#!/usr/bin/env node
// Phase 1 data migration: copy every event (fields + images) off the Webflow site.
// See plan/07-launch.md §1 for the selectors and plan/reference/webflow-inventory.md §4 for the slugs.
//
//   node scripts/scrape-webflow.mjs                 fetch, download missing images, write content/events/*.ts
//   node scripts/scrape-webflow.mjs --dry-run       fetch and report only, write nothing
//   node scripts/scrape-webflow.mjs --skip-content  download images, leave content/events/ alone
//   node scripts/scrape-webflow.mjs --cache-dir <d> reuse HTML saved in <d> (and save new pages there)
//
// Re-runnable: an image that already exists locally is never downloaded again, so posters that were
// moved in from public/images/Events/ are kept as they are. Requests go out at most CONCURRENCY at a
// time with a generic User-Agent.
//
// After the migration, content/events/*.ts is edited by hand. Re-running this script with content
// writing on overwrites those files, so commit first and review the diff.

import { createHash } from 'node:crypto';
import { access, mkdir, readFile, readdir, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SITE = 'https://www.asudsc.com';
const USER_AGENT = 'Mozilla/5.0 (compatible; site-migration-script/1.0)';
const CONCURRENCY = 3;

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PUBLIC_DIR = path.join(ROOT, 'public');
const EVENTS_IMG_DIR = path.join(PUBLIC_DIR, 'images', 'events');
const CONTENT_DIR = path.join(ROOT, 'content', 'events');

const args = process.argv.slice(2);
const DRY_RUN = args.includes('--dry-run');
const SKIP_CONTENT = args.includes('--skip-content');
const cacheIdx = args.indexOf('--cache-dir');
const CACHE_DIR = cacheIdx >= 0 ? path.resolve(args[cacheIdx + 1]) : null;

// ---------------------------------------------------------------------------
// Corrections. Webflow content bugs are fixed here instead of being copied
// (plan/reference/webflow-inventory.md §6). Each entry is { value?, comment }:
// `value` replaces the scraped value, `comment` is written next to the field.
// `_comment` goes above the whole event object.
// ---------------------------------------------------------------------------
const FIXES = {
  'introduction-to-serverless-web-apllications': {
    _comment: 'Slug keeps Webflow\'s "apllications" typo so the published URL still works.',
    name: { value: 'Introduction to Serverless Web Applications', comment: 'Webflow: "Apllications"' },
  },
  'info-session-fall-2026': {
    start: { value: '2026-09-21T18:30:00-07:00', comment: 'date confirmed by Hoang 2026-11-27 (Webflow had Sep 21, 2025)' },
  },
  'pro-web-scraping-powered-by-go': {
    location: { value: 'WLSN 103', comment: 'Webflow had "WSLN 103"' },
  },
  'cracking-ml-interviews-2': {
    location: { value: 'TBA', comment: "TODO: Webflow's location field held the date instead of a room" },
  },
  'intro-to-containers': {
    attendance: {
      value: undefined,
      comment:
        'Webflow\'s attendance field held a note instead: "Because of a streaming issue, we will be remaking & uploading the Intro to Containers workshop soon."',
    },
  },
  'devfest-phoenix-x-sunhacks': {
    end: { value: '2026-11-14T18:00:00-07:00', comment: 'from the home banner, 9:00 AM - 6:00 PM' },
    rsvpUrl: { value: 'https://forms.gle/oJiRMVcNu4q3svt3A', comment: 'RSVP button on the home banner' },
  },
};

// Home "featured event" banners (plan/reference/webflow-inventory.md §2). The banner image is
// downloaded to public/images/events/<slug>/banner.<ext>.
const FEATURED = {
  'devfest-phoenix-x-sunhacks': {
    bannerUrl:
      'https://cdn.prod.website-files.com/61ef5947f465385ddf91bef0/6af29bdf64d659c19ea487f6_devfest%20atendees.png',
    config: {
      kicker: 'Google Developer Group on Campus Invites You To',
      headline: 'DevFest × sunhacks ASU 2026',
      paragraphs: [
        "GDG Phoenix, GDG on Campus ASU, and sunhacks are bringing technical talks, hands-on workshops, and a weekend of hacking to ASU Tempe. Whether you're working on your first project or have a few under your belt, come learn something new and build with us!",
        'Want to experience both? Register for sunhacks to join the full weekend and take part in DevFest too!',
        'Only free on Saturday? Sign up for DevFest only for a day of learning and connecting with professionals. Lunch is provided!',
      ],
      timeLabel: '9:00 AM - 6:00 PM',
    },
  },
};

// Site-wide files (plan/reference/webflow-inventory.md §5) that Phase 0 did not already bring in.
// Favicons, OG image, fonts, logo, arrow and the 2026 team + advisor photos are already in the repo.
const WF = 'https://cdn.prod.website-files.com/61ef5947f465385ddf91bef0/';
const SITE_ASSETS = [
  // Hero background video (content/site.ts → heroVideo)
  [`${WF}61f0b1cb94ace368d470b71d_GDSC_hero_bg-transcode.mp4`, 'video/hero-bg.mp4'],
  [`${WF}61f0b1cb94ace368d470b71d_GDSC_hero_bg-transcode.webm`, 'video/hero-bg.webm'],
  [`${WF}61f0b1cb94ace368d470b71d_GDSC_hero_bg-poster-00001.jpg`, 'video/hero-bg-poster.jpg'],
  // /alumni photos (workstream 05)
  [`${WF}632392b5a48522202ceee9e7_9138646D-6B5A-45BC-860B-C0F57A0CAA4A%20(1).jpg`, 'images/alumni/ananay-arora.jpg'],
  [`${WF}61fdb2ef81c5e6787b38360f_andrew.jpg`, 'images/alumni/andrew-hill.jpg'],
  [`${WF}61fdb07e0ba0ef3eb317f459_abraham_trinh.jpg`, 'images/alumni/abraham-trinh.jpg'],
  [`${WF}6545f14bf091335e74afc8da_pavel.jpg`, 'images/alumni/pavel-ryabov.jpg'],
  [`${WF}69b25556779e7fc93bd3d689_Screenshot%202026-03-11%20at%2010.55.13%E2%80%AFPM.png`, 'images/alumni/mudit-arora.png'],
  [`${WF}68aa77f1ecd1967e246b1291_tempImage40SsUP.jpg`, 'images/alumni/abhirup-vijay-gunakar.jpg'],
  [`${WF}641c0420683a58adb4b0db98_aj.jpeg`, 'images/alumni/ajay-yadav.jpeg'],
  [`${WF}64eaa1daae5e8c4c70930737_IMG-0593-crop.jpeg`, 'images/alumni/zeel-shah.jpeg'],
];

// ---------------------------------------------------------------------------
// HTTP
// ---------------------------------------------------------------------------
async function fetchWithRetry(url, tries = 3) {
  for (let attempt = 1; ; attempt++) {
    try {
      const res = await fetch(url, { headers: { 'User-Agent': USER_AGENT } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res;
    } catch (err) {
      if (attempt >= tries) throw new Error(`${url}: ${err.message}`);
      await new Promise((r) => setTimeout(r, 1000 * attempt));
    }
  }
}

async function getHtml(urlPath) {
  const cacheFile = CACHE_DIR ? path.join(CACHE_DIR, `${urlPath.replace(/^\//, '')}.html`) : null;
  if (cacheFile && (await exists(cacheFile))) return readFile(cacheFile, 'utf8');
  const html = await (await fetchWithRetry(SITE + urlPath)).text();
  if (cacheFile) {
    await mkdir(path.dirname(cacheFile), { recursive: true });
    await writeFile(cacheFile, html);
  }
  return html;
}

/** Runs `fn` over `items` with at most `limit` in flight, keeping input order. */
async function mapPool(items, limit, fn) {
  const out = new Array(items.length);
  let next = 0;
  const workers = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (next < items.length) {
      const i = next++;
      out[i] = await fn(items[i], i);
    }
  });
  await Promise.all(workers);
  return out;
}

// ---------------------------------------------------------------------------
// HTML helpers (the markup is Webflow's generated output, regular enough for regexes)
// ---------------------------------------------------------------------------
function decode(s) {
  return s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&');
}

function text(html) {
  return decode(html.replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, ''))
    .replace(/\s+/g, ' ')
    .trim();
}

function attr(tag, name) {
  const m = tag.match(new RegExp(`\\s${name}="([^"]*)"`));
  return m ? decode(m[1]) : undefined;
}

/** A link field, or undefined when Webflow left it empty ("#"). */
function link(href) {
  if (!href || href === '#') return undefined;
  return href.trim();
}

/** Webflow responsive variants look like `name-p-500.png`; the original is `name.png`. */
function originalUrl(url) {
  return url.replace(/-p-\d+(\.[a-z0-9]+)$/i, '$1');
}

const MONTHS = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];

/** "April 1, 2022 5:00 PM" (Arizona time) → "2022-04-01T17:00:00-07:00". */
function toIso(label) {
  const m = label.match(/^([A-Za-z]+) (\d{1,2}), (\d{4})(?: (\d{1,2}):(\d{2}) ?([AP]M))?$/i);
  if (!m) return undefined;
  const month = MONTHS.indexOf(m[1].toLowerCase()) + 1;
  if (!month) return undefined;
  let hour = m[4] ? Number(m[4]) % 12 : 0;
  if (m[6] && m[6].toUpperCase() === 'PM') hour += 12;
  const pad = (n) => String(n).padStart(2, '0');
  return `${m[3]}-${pad(month)}-${pad(Number(m[2]))}T${pad(hour)}:${m[5] ?? '00'}:00-07:00`;
}

/** "100+ students attended this session" → "100+". Undefined when there is no head count. */
function toAttendance(label) {
  const m = label.match(/^(\d+\+?)/);
  return m ? m[1] : undefined;
}

// ---------------------------------------------------------------------------
// Parsing
// ---------------------------------------------------------------------------
function parseList(html) {
  const cards = [];
  const cardRe = /<a href="\/events\/([^"]+)" class="event-card[^"]*">([\s\S]*?)<\/a>/g;
  for (const [, slug, inner] of html.matchAll(cardRe)) {
    const title = inner.match(/class="event-title">([\s\S]*?)<\/div>/);
    const date = inner.match(/class="text-block-10">([\s\S]*?)<\/div>/);
    const img = inner.match(/<img [^>]*>/);
    cards.push({
      slug,
      name: title ? text(title[1]) : undefined,
      dateLabel: date ? text(date[1]) : undefined,
      image: img ? attr(img[0], 'src') : undefined,
    });
  }
  // The desktop hover list carries the CMS "image-style" option on each item.
  const styles = new Map();
  for (const [, style, slug] of html.matchAll(/image-style="([^"]*)"[^>]*>\s*<section[^>]*>\s*<a href="\/events\/([^"]+)"/g)) {
    if (style === 'tall' || style === 'wide') styles.set(slug, style);
  }
  for (const card of cards) card.imageStyle = styles.get(card.slug);
  return cards;
}

function parseDetail(html) {
  const pick = (re) => {
    const m = html.match(re);
    return m ? m : null;
  };
  const name = pick(/<h1 class="heading-16[^"]*">([\s\S]*?)<\/h1>/);
  const date = pick(/<div class="text-block-11 header[^"]*">([\s\S]*?)<\/div>/);
  const location = pick(/<div class="text-block-11( w-dyn-bind-empty)?">([\s\S]*?)<\/div>/);
  const attendance = pick(/<div class="text-block-11 attendance( w-dyn-bind-empty)?">([\s\S]*?)<\/div>/);
  const detailImg = pick(/<img [^>]*class="image-4[^"]*"[^>]*>/);
  const description = pick(/<meta content="([^"]*)" name="description"/);
  const ogImage = pick(/<meta content="([^"]*)" property="og:image"/);
  const recording = pick(/<a [^>]*href="([^"]*)"[^>]*>Video Recording<\/a>/);
  const instagram = pick(/<a [^>]*href="([^"]*)"[^>]*>Instagram Post<\/a>/);

  const gallery = [];
  for (const [tag] of html.matchAll(/<div [^>]*class="collection-item-8[^"]*"[^>]*>/g)) {
    // Quoted first: file names can contain ")" (e.g. "photo (1).jpg").
    const url = decode(tag).match(/background-image:\s*url\("([^"]+)"\)|background-image:\s*url\(([^)]+)\)/);
    if (url) gallery.push(originalUrl(url[1] ?? url[2]));
  }

  const detailSrc = detailImg && !/w-dyn-bind-empty/.test(detailImg[0]) ? attr(detailImg[0], 'src') : undefined;
  return {
    name: name ? text(name[1]) : undefined,
    dateLabel: date ? text(date[1]) : undefined,
    location: location && !location[1] ? text(location[2]) || undefined : undefined,
    attendanceLabel: attendance && !attendance[1] ? text(attendance[2]) || undefined : undefined,
    detailImage: detailSrc ? originalUrl(detailSrc) : undefined,
    ogImage: ogImage && ogImage[1] ? originalUrl(decode(ogImage[1])) : undefined,
    shortDescription: description ? decode(description[1]).trim() || undefined : undefined,
    recordingUrl: recording ? link(decode(recording[1])) : undefined,
    instagramPostUrl: instagram ? link(decode(instagram[1])) : undefined,
    gallery,
  };
}

// ---------------------------------------------------------------------------
// Files
// ---------------------------------------------------------------------------
async function exists(p) {
  try {
    await access(p);
    return true;
  } catch {
    return false;
  }
}

/** Existing local file named `<base>.<any ext>` in `dir`, or null. */
async function findLocal(dir, base) {
  if (!(await exists(dir))) return null;
  const hit = (await readdir(dir)).find((f) => path.parse(f).name === base);
  return hit ? path.join(dir, hit) : null;
}

function extOf(url) {
  const ext = path.extname(decodeURIComponent(new URL(url).pathname)).toLowerCase();
  return /^\.(png|jpe?g|gif|webp|avif|svg)$/.test(ext) ? ext : '.jpg';
}

const stats = { downloaded: 0, bytes: 0, reused: 0, duplicates: 0 };

const sha1 = (buf) => createHash('sha1').update(buf).digest('hex');

/**
 * Downloads `url` to `<dir>/<base><ext>` unless a `<base>.*` file is already there. Returns the public path.
 * With `sameAs` (public paths of files already saved), a download that is byte-identical to one of them
 * is not written: that file's path is returned instead.
 */
async function ensureImage(url, dir, base, sameAs = []) {
  const local = await findLocal(dir, base);
  if (local) {
    stats.reused++;
    return toPublicPath(local);
  }
  const target = path.join(dir, base + extOf(url));
  if (!DRY_RUN) {
    const res = await fetchWithRetry(url);
    const type = res.headers.get('content-type') ?? '';
    if (!type.startsWith('image/')) throw new Error(`${url}: not an image (${type})`);
    const buf = Buffer.from(await res.arrayBuffer());
    const hash = sha1(buf);
    for (const candidate of sameAs) {
      if (sha1(await readFile(path.join(PUBLIC_DIR, candidate))) === hash) {
        stats.duplicates++;
        return candidate;
      }
    }
    await mkdir(dir, { recursive: true });
    await writeFile(target, buf);
    stats.bytes += buf.length;
  }
  stats.downloaded++;
  return toPublicPath(target);
}

/** Downloads a site-wide file to public/<rel> unless it is already there. */
async function ensureAsset(url, rel) {
  const target = path.join(PUBLIC_DIR, rel);
  if (await exists(target)) {
    stats.reused++;
    return;
  }
  if (!DRY_RUN) {
    const buf = Buffer.from(await (await fetchWithRetry(url)).arrayBuffer());
    await mkdir(path.dirname(target), { recursive: true });
    await writeFile(target, buf);
    stats.bytes += buf.length;
  }
  stats.downloaded++;
}

function toPublicPath(file) {
  return '/' + path.relative(PUBLIC_DIR, file).split(path.sep).join('/');
}

// ---------------------------------------------------------------------------
// Content generation
// ---------------------------------------------------------------------------
function semesterOf(iso) {
  const year = Number(iso.slice(0, 4));
  const month = Number(iso.slice(5, 7));
  const season = month <= 5 ? 'spring' : month >= 8 ? 'fall' : 'summer';
  return { year, season, key: `${year}-${season}`, exportName: `${season}${year}` };
}

const SEASON_ORDER = { spring: 0, summer: 1, fall: 2 };

/** A JS string literal: single quotes, or double quotes when that avoids escaping. */
function q(s) {
  const str = String(s).replace(/\\/g, '\\\\');
  if (str.includes("'") && !str.includes('"')) return `"${str}"`;
  return `'${str.replace(/'/g, "\\'")}'`;
}

function line(indent, key, value, comment) {
  return `${indent}${key}: ${value},${comment ? ` // ${comment}` : ''}`;
}

const FIELD_ORDER = [
  'slug',
  'name',
  'start',
  'end',
  'location',
  'shortDescription',
  'poster',
  'detailImage',
  'gallery',
  'recordingUrl',
  'instagramPostUrl',
  'rsvpUrl',
  'attendance',
  'imageStyle',
  'featured',
];

function serializeEvent(event, comments) {
  const i = '    ';
  const out = [];
  if (comments._comment) out.push(`  {`, `${i}// ${comments._comment}`);
  else out.push('  {');
  for (const key of FIELD_ORDER) {
    const value = event[key];
    const comment = comments[key];
    if (value === undefined) {
      if (comment) out.push(`${i}// ${key}: none. ${comment}`);
      continue;
    }
    if (key === 'gallery') {
      out.push(`${i}gallery: [`, ...value.map((g) => `${i}  ${q(g)},`), `${i}],`);
    } else if (key === 'featured') {
      out.push(
        `${i}featured: {`,
        line(`${i}  `, 'kicker', q(value.kicker)),
        line(`${i}  `, 'headline', q(value.headline)),
        line(`${i}  `, 'bannerImage', q(value.bannerImage)),
        `${i}  paragraphs: [`,
        ...value.paragraphs.map((p) => `${i}    ${q(p)},`),
        `${i}  ],`,
        line(`${i}  `, 'timeLabel', q(value.timeLabel)),
        `${i}},`,
      );
    } else {
      out.push(line(i, key, q(value), comment));
    }
  }
  out.push('  },');
  return out.join('\n');
}

function semesterFile(sem, items) {
  const title = `${sem.season[0].toUpperCase()}${sem.season.slice(1)} ${sem.year}`;
  return [
    "import type { ClubEvent } from '@/types/content';",
    '',
    `// ${title}. Times are Arizona time (UTC-07:00, no daylight saving).`,
    '// Imported from asudsc.com by scripts/scrape-webflow.mjs. Edit by hand from here on.',
    '',
    `export const ${sem.exportName}: ClubEvent[] = [`,
    ...items.map(({ event, comments }) => serializeEvent(event, comments)),
    '];',
    '',
  ].join('\n');
}

function indexFile(sems) {
  return [
    "import type { ClubEvent } from '@/types/content';",
    ...sems.map((s) => `import { ${s.exportName} } from './${s.key}';`),
    '',
    '// Every event, newest first. To add an event: put its poster in',
    '// public/images/events/<slug>/poster.png, add one object to the right semester',
    '// file, and (for a new semester) create that file and import it here.',
    '',
    'export const events: ClubEvent[] = [',
    ...sems.map((s) => `  ...${s.exportName},`),
    '].sort((a, b) => Date.parse(b.start) - Date.parse(a.start));',
    '',
  ].join('\n');
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------
async function dirSize(dir) {
  if (!(await exists(dir))) return 0;
  let total = 0;
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    total += entry.isDirectory() ? await dirSize(p) : (await stat(p)).size;
  }
  return total;
}

const mb = (n) => `${(n / 1024 / 1024).toFixed(1)} MB`;

async function main() {
  console.log(`Reading ${SITE}/events${DRY_RUN ? ' (dry run)' : ''}`);
  const cards = parseList(await getHtml('/events'));
  console.log(`Found ${cards.length} events.`);

  const report = { noPoster: [], noLocation: [], noDate: [], attendanceNotes: [], nameDiffs: [], fixes: [] };

  const scraped = await mapPool(cards, CONCURRENCY, async (card) => {
    const d = parseDetail(await getHtml(`/events/${card.slug}`));
    const dir = path.join(EVENTS_IMG_DIR, card.slug);
    const fixes = FIXES[card.slug] ?? {};

    const event = {
      slug: card.slug,
      name: d.name ?? card.name,
      start: d.dateLabel ? toIso(d.dateLabel) : undefined,
      location: d.location,
      shortDescription: d.shortDescription,
      recordingUrl: d.recordingUrl,
      instagramPostUrl: d.instagramPostUrl,
      attendance: d.attendanceLabel ? toAttendance(d.attendanceLabel) : undefined,
      imageStyle: card.imageStyle,
    };
    if (d.attendanceLabel && !event.attendance) report.attendanceNotes.push(`${card.slug}: "${d.attendanceLabel}"`);
    if (card.name && d.name && card.name !== d.name) report.nameDiffs.push(`${card.slug}: list "${card.name}" vs page "${d.name}"`);

    // Poster = the CMS "image" field (list card), falling back to og:image.
    const posterUrl = card.image ? originalUrl(card.image) : d.ogImage;
    const localPoster = await findLocal(dir, 'poster');
    if (localPoster) {
      event.poster = toPublicPath(localPoster);
      stats.reused++;
    } else if (posterUrl) {
      event.poster = await ensureImage(posterUrl, dir, 'poster');
    }
    if (d.gallery.length) {
      const galleryDir = path.join(dir, 'gallery');
      event.gallery = [];
      for (const [n, url] of d.gallery.entries()) {
        event.gallery.push(await ensureImage(url, galleryDir, String(n + 1).padStart(2, '0')));
      }
    }

    // The detail page image is a separate CMS field (description-page-image). It is often a re-upload
    // of the poster (then it is dropped) or of a gallery photo (then it points at that file).
    if (d.detailImage && d.detailImage !== posterUrl) {
      const detail = await ensureImage(d.detailImage, dir, 'detail', [event.poster, ...(event.gallery ?? [])].filter(Boolean));
      if (detail !== event.poster) event.detailImage = detail;
    }

    const featured = FEATURED[card.slug];
    if (featured) {
      const bannerImage = await ensureImage(featured.bannerUrl, dir, 'banner');
      event.featured = { ...featured.config, bannerImage };
    }

    const comments = {};
    for (const [key, fix] of Object.entries(fixes)) {
      if (key === '_comment') {
        comments._comment = fix;
        continue;
      }
      if ('value' in fix) event[key] = fix.value;
      if (fix.comment) comments[key] = fix.comment;
      report.fixes.push(`${card.slug}.${key}${'value' in fix ? ` = ${JSON.stringify(fix.value)}` : ''}${fix.comment ? ` (${fix.comment})` : ''}`);
    }

    if (!event.poster) report.noPoster.push(card.slug);
    if (!event.location) report.noLocation.push(card.slug);
    if (!event.start) report.noDate.push(`${card.slug} ("${d.dateLabel ?? ''}")`);
    process.stdout.write('.');
    return { event, comments };
  });
  process.stdout.write('\n');

  console.log(`Site assets: ${SITE_ASSETS.length} files`);
  await mapPool(SITE_ASSETS, CONCURRENCY, ([url, rel]) => ensureAsset(url, rel));

  // Group by semester, newest first.
  const groups = new Map();
  for (const item of scraped) {
    if (!item.event.start) continue;
    const sem = semesterOf(item.event.start);
    if (!groups.has(sem.key)) groups.set(sem.key, { sem, items: [] });
    groups.get(sem.key).items.push(item);
  }
  const ordered = [...groups.values()].sort(
    (a, b) => b.sem.year - a.sem.year || SEASON_ORDER[b.sem.season] - SEASON_ORDER[a.sem.season],
  );
  for (const g of ordered) g.items.sort((a, b) => Date.parse(b.event.start) - Date.parse(a.event.start));

  if (!DRY_RUN && !SKIP_CONTENT) {
    await mkdir(CONTENT_DIR, { recursive: true });
    for (const { sem, items } of ordered) await writeFile(path.join(CONTENT_DIR, `${sem.key}.ts`), semesterFile(sem, items));
    await writeFile(path.join(CONTENT_DIR, 'index.ts'), indexFile(ordered.map((g) => g.sem)));
  }

  const galleryCount = scraped.reduce((n, s) => n + (s.event.gallery?.length ?? 0), 0);
  console.log('\n== Report ==');
  console.log(`Events: ${scraped.length} in ${ordered.length} semester files (${ordered.map((g) => `${g.sem.key}: ${g.items.length}`).join(', ')})`);
  console.log(`Events with a gallery: ${scraped.filter((s) => s.event.gallery).length}, gallery images: ${galleryCount}`);
  console.log(`Events with a separate detail image: ${scraped.filter((s) => s.event.detailImage).length}`);
  console.log(
    `Images: ${stats.downloaded} downloaded (${mb(stats.bytes)}), ${stats.reused} already local, ${stats.duplicates} duplicates not saved`,
  );
  console.log(`public/images/events/ is now ${mb(await dirSize(EVENTS_IMG_DIR))}`);
  const list = (label, items) => console.log(`${label}: ${items.length ? `\n  - ${items.join('\n  - ')}` : 'none'}`);
  list('Missing poster', report.noPoster);
  list('Missing location', report.noLocation);
  list('Missing or unreadable date', report.noDate);
  list('Attendance text without a head count (skipped)', report.attendanceNotes);
  list('Title differs between list and detail page', report.nameDiffs);
  list('Corrections applied (FIXES)', report.fixes);
  if (DRY_RUN) console.log('\nDry run: nothing was written.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

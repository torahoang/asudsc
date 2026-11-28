// Turn the share links stored in content/events into embeddable URLs.

/**
 * YouTube video id from a watch, short, live, shorts or embed URL, or null.
 * "https://www.youtube.com/watch?v=NZ5wZJlFsEU" → "NZ5wZJlFsEU", "https://youtu.be/abc" → "abc",
 * "https://www.youtube.com/live/abc?si=x" → "abc".
 */
export function youtubeId(url: string): string | null {
  try {
    const u = new URL(url);
    const host = u.hostname.replace(/^www\.|^m\./, '');
    if (host === 'youtu.be') return u.pathname.slice(1).split('/')[0] || null;
    if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
      const v = u.searchParams.get('v');
      if (v) return v;
      const match = u.pathname.match(/^\/(?:live|shorts|embed)\/([\w-]+)/);
      return match ? match[1] : null;
    }
  } catch {
    // not a URL
  }
  return null;
}

/** Privacy-friendly YouTube embed URL (no cookies until the visitor presses play). */
export function youtubeEmbedUrl(id: string): string {
  return `https://www.youtube-nocookie.com/embed/${id}`;
}

/**
 * Instagram embed URL from a post link, or null.
 * Handles /p/<code>/, /reel/<code>/, /tv/<code>/ and profile-prefixed links like /asu.dsc/p/<code>/.
 */
export function instagramEmbedUrl(url: string): string | null {
  const match = url.match(/instagram\.com\/(?:[\w.]+\/)?(p|reel|tv)\/([\w-]+)/);
  return match ? `https://www.instagram.com/${match[1]}/${match[2]}/embed` : null;
}

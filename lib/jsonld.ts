import { site, socials } from '@/content/site';
import { team } from '@/content/team';

/** schema.org Organization for the home page (replaces Webflow's hand-written JSON-LD). */
export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: site.name,
    alternateName: site.alternateName,
    url: site.url,
    logo: `${site.url}${site.logo.src}`,
    description: site.description,
    sameAs: [site.discordUrl, site.sunDevilCentralUrl, ...Object.values(socials)],
    memberOf: { '@type': 'CollegeOrUniversity', name: 'Arizona State University' },
    member: team.members.map((m) => ({ '@type': 'Person', name: m.name, jobTitle: m.role })),
  };
}

/** Serialise JSON-LD for a <script> tag without letting "<" close it early. */
export function jsonLdScript(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

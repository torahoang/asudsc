import type { NavItem, SocialLink } from '@/types/content';

// Site-wide settings: names, URLs, navigation and social links.
// Edit this file to change anything that appears on more than one page.

/**
 * Club inbox for the Email icon in "Get Involved" (rendered as a mailto: link).
 * The icon is hidden while this is empty. Live Webflow pointed it at "#".
 */
const contactEmail = 'developerstudentclubasu@gmail.com';

export const site = {
  name: 'Google Developer Group @ Arizona State University',
  shortName: 'GDG @ ASU',
  /** Old brand, kept as the JSON-LD alternateName for search continuity. */
  alternateName: 'Google Developer Student Clubs - Arizona State University',
  footerName: 'Google Developer Group on Campus @ ASU',
  url: 'https://www.asudsc.com',
  description:
    'We are a community of software engineers looking to learn beyond the classroom. We help you identify your niche and passion in the broad field of Software Engineering, and help you learn those technologies to prepare you for the industry ahead.',
  logo: { src: '/images/dsclogo.svg', alt: 'ASU DSC Logo' },
  ogImage: { src: '/images/og-thumbnail.jpg', width: 1200, height: 630 },
  contactEmail,
  discordUrl: 'https://discord.com/invite/E8rZATvPD8',
  sunDevilCentralUrl: 'https://sundevilcentral.eoss.asu.edu/GDSC/club_signup',
  /**
   * Hero background video. Still hotlinked from Webflow's CDN: download these
   * into public/video/ and update the paths before Webflow is shut down.
   */
  heroVideo: {
    mp4: 'https://cdn.prod.website-files.com/61ef5947f465385ddf91bef0/61f0b1cb94ace368d470b71d_GDSC_hero_bg-transcode.mp4',
    webm: 'https://cdn.prod.website-files.com/61ef5947f465385ddf91bef0/61f0b1cb94ace368d470b71d_GDSC_hero_bg-transcode.webm',
    poster:
      'https://cdn.prod.website-files.com/61ef5947f465385ddf91bef0/61f0b1cb94ace368d470b71d_GDSC_hero_bg-poster-00001.jpg',
  },
} as const;

/**
 * Navbar items, in order. The item whose route matches the current page is
 * shown in bold. Links with a "#" are anchors on the home page.
 * TODO(04, 05): point "Core Team" at /core-team once that page exists.
 * /alumni 404s until workstream 05 builds it.
 */
export const navItems: NavItem[] = [
  { href: '/', label: 'Home' },
  { href: '/#about-section', label: 'About' },
  { href: '/#core-team', label: 'Core Team' },
  { href: '/events', label: 'Events' },
  { href: '/alumni', label: 'Alumni' },
];

export const socials = {
  instagram: 'https://www.instagram.com/asu.dsc/',
  x: 'https://x.com/asudsc',
  facebook: 'https://www.facebook.com/asudsc',
  linkedin: 'https://www.linkedin.com/company/asudsc/',
  youtube: 'https://www.youtube.com/@asudsc',
} as const;

/** Icon row shown under "Get Involved" and in the footer, in display order. */
export const socialLinks: SocialLink[] = [
  { label: 'Instagram', href: socials.instagram, iconSrc: '/images/insta.png', iconAlt: 'Instagram' },
  { label: 'X', href: socials.x, iconSrc: '/images/twitter.png', iconAlt: 'X' },
  { label: 'Facebook', href: socials.facebook, iconSrc: '/images/fb.png', iconAlt: 'Facebook' },
  ...(contactEmail
    ? [{ label: 'Email', href: `mailto:${contactEmail}`, iconSrc: '/images/email.png', iconAlt: 'Email' }]
    : []),
  { label: 'LinkedIn', href: socials.linkedin, iconSrc: '/images/linkedin.png', iconAlt: 'LinkedIn' },
  { label: 'YouTube', href: socials.youtube, iconSrc: '/images/yticon.png', iconAlt: 'YouTube' },
];

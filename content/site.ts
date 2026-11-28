import type { NavItem, SocialLink } from '@/types/content';

// Site-wide settings: names, URLs, navigation and social links.
// Edit this file to change anything that appears on more than one page.

/**
 * Club inbox for the Email icon in "Get Involved" (rendered as a mailto: link).
 * The icon is hidden while this is empty. Live Webflow pointed it at "#".
 */
const contactEmail = 'developerstudentclubasu@gmail.com';

export const site = {
  /** Home page title, og:site_name and the JSON-LD name (decided with Hoang, 2026-11-27). */
  name: 'Google Developer Group on Campus @ ASU',
  shortName: 'GDG @ ASU',
  /** Old brand (the Webflow title), kept as the JSON-LD alternateName and in the description for search. */
  alternateName: 'Google Developer Student Clubs - Arizona State University',
  footerName: 'Google Developer Group on Campus @ ASU',
  /** Canonical origin: www, as on Webflow. Vercel redirects the bare domain to it. */
  url: 'https://www.asudsc.com',
  description:
    'Google Developer Group on Campus @ ASU, formerly Google Developer Student Clubs - Arizona State University, is a community of software engineers looking to learn beyond the classroom. We help you identify your niche and passion in the broad field of Software Engineering, and help you learn those technologies to prepare you for the industry ahead.',
  logo: { src: '/images/dsclogo.svg', alt: 'ASU DSC Logo' },
  /** Google Analytics 4, the same property Webflow used, so history continues. Loaded on the production deployment only. */
  gaId: 'G-9ZFTK1JP53',
  contactEmail,
  discordUrl: 'https://discord.com/invite/E8rZATvPD8',
  sunDevilCentralUrl: 'https://sundevilcentral.eoss.asu.edu/GDSC/club_signup',
  /** Hero background video, self-hosted (copied from Webflow's CDN by scripts/scrape-webflow.mjs). */
  heroVideo: {
    mp4: '/video/hero-bg.mp4',
    webm: '/video/hero-bg.webm',
    poster: '/video/hero-bg-poster.jpg',
  },
  /**
   * Full-screen loading curtain (components/layout/PageLoadOverlay), rebuilt from Webflow.
   * enabled: false turns it off on every page.
   * oncePerSession: true plays it on the first page load of a browser-tab session and on reloads,
   * and skips it on client-side navigation. false plays it on every page view, like Webflow did.
   */
  loadingOverlay: {
    enabled: true,
    oncePerSession: true,
  },
} as const;

/**
 * Navbar items, in order. The item whose route matches the current page is
 * shown in bold. Links with a "#" are anchors on the home page.
 */
export const navItems: NavItem[] = [
  { href: '/', label: 'Home' },
  { href: '/#about-section', label: 'About' },
  { href: '/core-team', label: 'Core Team' },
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

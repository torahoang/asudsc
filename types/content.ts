// Shared content types. The event fields mirror the old Webflow CMS "Events"
// collection (field slug in the trailing comment) so data can move across 1:1.

export type ClubEvent = {
  slug: string; // Webflow slug, never renamed → URL /events/<slug>
  name: string; // name
  start: string; // ISO with Arizona offset, e.g. "2026-11-14T09:00:00-07:00" (start-date-time)
  end?: string; // end-date-time
  location: string; // location
  shortDescription?: string; // short-description (meta description + cards)
  description?: string[]; // description (rich text → paragraphs)
  poster: string; // image, path under /public
  detailImage?: string; // description-page-image
  gallery?: string[]; // gallery
  recordingUrl?: string; // recording (YouTube watch URL)
  instagramPostUrl?: string; // instagram-post-link
  rsvpUrl?: string; // rsvp-link
  githubUrl?: string; // github
  slidesUrl?: string; // slides
  assetsUrl?: string; // assets
  attendance?: string; // attendance: head count as Webflow showed it, e.g. "100+" or "45"
  imageStyle?: 'tall' | 'wide'; // image-style
  featured?: FeaturedEventConfig; // present → home banner while the event is upcoming
};

export type FeaturedEventConfig = {
  kicker: string; // "Google Developer Group on Campus Invites You To"
  headline: string; // "DevFest × sunhacks ASU 2026"
  bannerImage: string;
  paragraphs: string[];
  timeLabel: string; // "9:00 AM - 6:00 PM"
};

export type TeamMember = {
  name: string;
  role: string;
  imageSrc: string;
  imageAlt: string;
  href?: string; // LinkedIn or portfolio
};

export type Advisor = {
  name: string;
  title: string; // e.g. "Club Advisor"
  imageSrc: string;
  imageAlt: string;
};

export type Team = {
  year: number;
  members: TeamMember[];
  advisors: Advisor[];
};

export type Alumnus = {
  name: string;
  href?: string;
  imageSrc?: string;
  roles: { title: string; years: string }[];
};

export type RecruitingRole = {
  title: string;
  /** One line after the title: "Responsible for …". */
  summary: string;
  bullets: string[];
  /** Listed on /officer-recruiting-roles only when true (lets a role's text stay for the next cycle). */
  open: boolean;
};

export type Recruiting = {
  /** Master switch: Apply buttons and the home banner only show while this is true. */
  isOpen: boolean;
  /** ISO date-time. Shown as "Apply by …"; after it passes, recruiting counts as closed. */
  deadline?: string;
  applyUrl: string;
  title: string;
  intro: string;
  /** Shown instead of the Apply button while closed. {instagram} and {discord} become links. */
  closedMessage: string;
  banner: { heading: string; blurb: string; cta: string };
  roles: RecruitingRole[];
};

export type SocialLink = {
  label: string;
  href: string;
  iconSrc: string; // path under /public
  iconAlt: string;
};

export type NavItem = {
  href: string;
  label: string;
};

export type ImageAsset = {
  src: string;
  alt: string;
  width: number;
  height: number;
  priority?: boolean;
};

export type FeatureCardData = {
  title: string;
  description: string;
  image: ImageAsset;
};

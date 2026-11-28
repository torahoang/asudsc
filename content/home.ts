import type { FeatureCardData } from '@/types/content';

// Copy for the home page sections, top to bottom.

export const hero = {
  headingLines: ['Google Developer Group', 'Arizona State University'],
  tagline: 'Community of Software Engineers learning outside the classroom.',
};

export const getInvolved = {
  heading: 'Get Involved',
  title: 'Google Developer Group @ ASU',
  description:
    'is free and open to all students of Arizona State University. Engage with our club through Discord and Sun Devil Central. Follow us on Instagram and Twitter/X.',
  discordLabel: 'Join our Discord',
  sunDevilCentralLabel: 'Join on SunDevilCentral',
  illustration: { src: '/images/heroimage.png', alt: 'Community illustration' },
};

export const about = {
  heading: 'About Us',
  paragraphs: [
    'Software Engineering is a broad, rapidly-changing industry — and navigating where and how to start learning can be cumbersome. ' +
      'Google Developer Group @ ASU is a community of software engineers looking to learn beyond the classroom. ' +
      'We help you identify your passion in the broad field of Software Engineering, and help you learn those technologies to prepare you for the industry ahead.',
  ],
  cards: [
    {
      title: 'Hands-on Workshops',
      description:
        'Hands-on Workshops get your feet wet with different tools, languages and platforms every few weeks.',
      image: { src: '/images/workshop.jpg', alt: 'People collaborating at a workshop', width: 1200, height: 900 },
    },
    {
      title: 'Résumé Reviews',
      description:
        'Polish the one pager that companies look at for 6 seconds. Come to the résumé review to gain a different perspective on your résumé, and get some tips!',
      image: { src: '/images/resume.jpg', alt: 'Person reviewing a résumé on a laptop', width: 1200, height: 900 },
    },
    {
      title: 'Build & Showcase',
      description:
        "Build great things for yourselves or others, with others. Showcase what you've accomplished and all of your great work at the end!",
      image: { src: '/images/build&show.jpg', alt: 'Speaker presenting to an audience', width: 1200, height: 900 },
    },
  ] satisfies FeatureCardData[],
};

export const eventsCoverflow = {
  heading: 'Check out our events!',
  /**
   * Optional override: event slugs to show instead, in display order (e.g. to feature a few).
   * Empty (the default, decided by Hoang 2026-11-27) → the newest `count` past events, so new
   * events appear on home automatically once they're over.
   */
  slugs: [] as string[],
  /** How many past events the coverflow shows, newest first, when `slugs` is empty. */
  count: 17,
};

export const clubAdvisors = {
  heading: 'Club Advisors',
  /** Button under the advisors (live Webflow: "View all members"). */
  viewAll: { label: 'View all members', href: '/core-team' },
};

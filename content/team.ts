import type { Team } from '@/types/content';

/** Copy for the /core-team page. */
export const teamPage = {
  title: 'Core Team',
  description:
    'Meet the core team and club advisor of Google Developer Group on Campus at Arizona State University.',
  advisorHeading: { one: 'Club Advisor', many: 'Club Advisors' },
  /** Followed by the team year: "Core Team of 2026". */
  teamHeadingPrefix: 'Core Team of',
};

// The current core team and club advisors. Used by the home marquee and the
// advisor section, and by /core-team. Change it once here and both update. Order here = display order.
//
// New school year: move outgoing officers to content/alumni.ts with their role
// history, update `year`, and add new photos to public/images/team/.

export const team: Team = {
  year: 2026,
  members: [
    {
      name: 'Hoang Quy Nguyen',
      role: 'President',
      imageSrc: '/images/team/Hoang.jpg',
      imageAlt: 'Portrait of Hoang Quy Nguyen',
      href: 'https://www.linkedin.com/in/quy-hoang-nguyen/',
    },
    {
      name: 'Calvin Moody',
      role: 'Vice President',
      imageSrc: '/images/team/Calvin.png',
      imageAlt: 'Portrait of Calvin Moody',
      href: 'https://www.linkedin.com/in/calvin-moody-41aa41300/',
    },
    {
      name: 'Somang Lee',
      role: 'Treasurer',
      imageSrc: '/images/team/Somang.jpg',
      imageAlt: 'Portrait of Somang Lee',
      href: 'https://www.linkedin.com/in/somangaiyannalee/',
    },
    {
      name: 'Yashu Patel',
      role: 'Logistics Lead',
      imageSrc: '/images/team/Yashu.jpg',
      imageAlt: 'Portrait of Yashu Patel',
      href: 'https://www.linkedin.com/in/patel-yashu/',
    },
    {
      name: 'Aarshdeep Singh Nandra',
      role: 'Technical Officer',
      imageSrc: '/images/team/Aarshdeep.png',
      imageAlt: 'Portrait of Aarshdeep Singh Nandra',
      href: 'https://www.linkedin.com/in/aarshdeep-singh-nandra-79b1042a3/',
    },
    {
      // TODO: get Jaineel's LinkedIn URL from Jaineel (live Webflow links to Calvin's by mistake).
      name: 'Jaineel Shah',
      role: 'Technical Officer',
      imageSrc: '/images/team/Jaineel.jpg',
      imageAlt: 'Portrait of Jaineel Shah',
    },
    {
      // TODO: get Gargi's LinkedIn URL from Gargi (live Webflow links to Calvin's by mistake).
      name: 'Gargi Dusane',
      role: 'Growth Officer',
      imageSrc: '/images/team/Gargi.jpg',
      imageAlt: 'Portrait of Gargi Dusane',
    },
    {
      name: 'Hannah Nguyen',
      role: 'Director of Social Media and Collaborations',
      imageSrc: '/images/team/Hannah.png',
      imageAlt: 'Portrait of Hannah Nguyen',
      href: 'https://hannahnguyen-hanuh.github.io/Hannah-Nguyen-Portfolio/',
    },
    {
      name: 'Aayush Swami',
      role: 'Fulton Finance Officer',
      imageSrc: '/images/team/Aayush.jpeg',
      imageAlt: 'Portrait of Aayush Swami',
      href: 'https://www.linkedin.com/in/aayush-swami/',
    },
    {
      name: 'Ananya Sharma',
      role: 'Industry Outreach Officer',
      imageSrc: '/images/team/Ananya.jpg',
      imageAlt: 'Portrait of Ananya Sharma',
      href: 'https://www.linkedin.com/in/ananyaasharmaa/',
    },
    {
      name: 'Sai Rithwik Kukunuri',
      role: 'Graphics Design Officer',
      imageSrc: '/images/team/Sai.png',
      imageAlt: 'Portrait of Sai Rithwik Kukunuri',
      href: 'https://www.linkedin.com/in/rithwik0801/',
    },
  ],
  advisors: [
    {
      name: 'Professor Ben Zhou',
      title: 'Club Advisor',
      imageSrc: '/images/team/BenZhou.jpg',
      imageAlt: 'Professor Ben Zhou',
    },
  ],
};

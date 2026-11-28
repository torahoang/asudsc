import type { Alumnus } from '@/types/content';

// Past officers shown on /alumni, in display order (founders first, as on the old Webflow page).
// New school year: move outgoing officers here from content/team.ts with their role history.
// Photos go in public/images/alumni/<kebab-name>.<ext>. Without a photo, the card shows initials.

/** Copy for the /alumni page. */
export const alumniPage = {
  title: 'Alumni',
  description:
    'Past officers of Google Developer Group on Campus at Arizona State University (formerly Google Developer Student Clubs).',
};

export const alumni: Alumnus[] = [
  {
    name: 'Ananay Arora',
    href: 'https://www.ananayarora.com/',
    imageSrc: '/images/alumni/ananay-arora.jpg',
    roles: [
      { title: 'Founder, President', years: '2019 - 2022' },
      { title: 'Vice President', years: '2020' },
    ],
  },
  {
    name: 'Andrew Hill',
    href: 'https://andrewhill.me',
    imageSrc: '/images/alumni/andrew-hill.jpg',
    roles: [
      { title: 'Founder, Vice President', years: '2019 - 2022' },
      { title: 'President', years: '2020' },
    ],
  },
  {
    name: 'Abraham Trinh',
    href: 'https://www.linkedin.com/in/abraham-trinh/',
    imageSrc: '/images/alumni/abraham-trinh.jpg',
    roles: [{ title: 'Vice President', years: '2021 - 2022' }],
  },
  {
    name: 'Pavel Ryabov',
    href: 'https://www.linkedin.com/in/pavelryabov/',
    imageSrc: '/images/alumni/pavel-ryabov.jpg',
    roles: [
      { title: 'Vice President of Engineering', years: '2023 - 2024' },
      { title: 'President', years: '2024 - 2025' },
      { title: 'Student Advisor', years: '2025' },
    ],
  },
  {
    name: 'Mudit Arora',
    href: 'https://www.linkedin.com/in/aroramudit/',
    imageSrc: '/images/alumni/mudit-arora.png',
    roles: [{ title: 'Vice President', years: '2023 - 2024' }], // Webflow: "2023 -2024"
  },
  {
    name: 'Abhirup Vijay Gunakar',
    href: 'https://www.linkedin.com/in/abhirupvg/',
    imageSrc: '/images/alumni/abhirup-vijay-gunakar.jpg',
    roles: [
      { title: 'Vice President', years: '2023 - 2025' },
      { title: 'President', years: '2025 - 2026' },
    ],
  },
  {
    name: 'Ajay Yadav',
    href: 'https://www.linkedin.com/in/ajay3568yadav/',
    imageSrc: '/images/alumni/ajay-yadav.jpeg',
    roles: [
      { title: 'Graphics Officer', years: '2022 - 2024' },
      { title: 'Graphic Design Lead', years: '2024 - 2025' },
    ],
  },
  {
    name: 'Zeel Shah',
    href: 'https://www.linkedin.com/in/shah-zeel/',
    imageSrc: '/images/alumni/zeel-shah.jpeg',
    roles: [
      { title: 'Technical Officer', years: '2023 - 2024' },
      { title: 'Vice President', years: '2024 - 2026' },
      { title: 'Senior Vice President', years: '2026' }, // Webflow: "2026 - 2026"
    ],
  },
];

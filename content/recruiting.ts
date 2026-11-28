import type { Recruiting } from '@/types/content';

// Officer recruiting: the /officer-recruiting-roles page and the home banner.
// To open a recruiting cycle: set isOpen: true, set deadline (ISO, Arizona time), check applyUrl,
// and mark the roles you're hiring for with open: true. /officer-hiring redirects to applyUrl.

export const recruiting: Recruiting = {
  isOpen: false,
  // deadline: '2027-02-21T23:59:00-07:00',
  applyUrl: 'https://forms.gle/WwdZLZ11ssMs8GTx7',
  title: 'Officer Recruiting - Open Roles',
  intro:
    "For all roles, you'll be working closely with the President, Vice Presidents and the entire team. We're looking for people with initiative, time commitment and passion to be a part of something great!",
  closedMessage:
    'Applications are currently closed. Follow us on {instagram} and {discord} to hear when the next cycle opens.',
  banner: {
    heading: 'Officer recruitment is here!',
    blurb:
      "We're looking for talented, passionate and dedicated individuals to come help us create the best Software Engineering community on campus!",
    cta: 'Apply Here',
  },
  // Text copied from the live Webflow page. Only Technical Officer was visible there; the other
  // four were hidden, so they start with open: false.
  roles: [
    {
      title: 'Marketing and Social Director',
      summary: 'Responsible for handling our Instagram, Twitter account, and other social media platforms.',
      bullets: [
        'Engage with the club members by posting at least 1-2 stories per week on Instagram.',
        'Take initiative, develop plans and strategies to market the workshops, events for the club, and make it recognizable.',
        'Branch out to maintain significant presence on other platforms like Twitter, LinkedIn and any major social media accounts.',
      ],
      open: false,
    },
    {
      title: 'Graphic Designer Director',
      summary: 'Responsible for making posters, banners, graphic content using Canva, or any other software.',
      bullets: [
        'Should be proficient in their work, know about color theory, have good knowledge of design, and etc.',
        'Adobe Illustrator or Adobe Photoshop is a plus. Will design for official club merchandise like t-shirts, mugs, etc.',
        'Collaborate with the marketing team to market the workshops and events that the club hosts. Collaborate with the web development team to create posters for the website.',
      ],
      open: false,
    },
    {
      title: 'Industry Outreach Director',
      summary: 'Responsible for communicating with tech companies and forming partnerships.',
      bullets: [
        'Come up with strategies for partnerships / sponsorships with companies.',
        'Work closely with the team to organize a career fair.',
        'Form partnerships with other groups on campus.',
        'Responsible for handling any other task as required by FSOs.',
      ],
      open: false,
    },
    {
      title: 'Video Production Director',
      summary: 'Responsible for any video related work in regards to the club.',
      bullets: [
        "Capture videos of the club's events, and edit them using Premiere Pro, After Effects or Final Cut Pro.",
        'Prepare content to go on social media channels.',
        "Work with the team to come up with ideas for the club's YouTube channel.",
      ],
      open: false,
    },
    {
      title: 'Technical Officer',
      summary: 'Responsible for developing club workshops and any technical work.',
      bullets: [
        'Help in creating workshop content.',
        'Work with the team to come up with ideas about workshops and have a strategic plan for them.',
        'Be passionate about learning as well as teaching others.',
      ],
      open: true,
    },
  ],
};

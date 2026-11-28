// Short links on asudsc.com (for posters, slides and QR codes), e.g. asudsc.com/discord.
// Copied from Webflow → Site settings → Publishing → 301 redirects on 2026-11-27 (all 18 rules there;
// /members, /officer and /officer-hiring are set up in next.config.ts instead).
//
// They are temporary (307) redirects on purpose: browsers remember permanent ones, so after a link
// here is changed, people who used it before would keep landing on the old page. Decided with Hoang.
//
// To add one: add a line { source: '/name', destination: 'https://…' }. Takes effect on the next deploy.

export type ShortLink = { source: `/${string}`; destination: string };

export const shortLinks: ShortLink[] = [
  // Google Form
  { source: '/apply', destination: 'https://docs.google.com/forms/d/e/1FAIpQLSejhLhSuBXNIPLACDg7XB4oX3vHh7wKy_2Narbn2245Mm66HQ/viewform' },
  // Notion page for the GDG x IISE F1 workshop
  { source: '/f1', destination: 'https://midnight-clover-912.notion.site/GDG-x-IISE-ASU-F1-Workshop-31adb46c194b8037ac51e8d69f5531b8' },
  { source: '/wrapped', destination: 'https://www.instagram.com/p/DR3OqTFEZfL/?igsh=MXFvNXN1bmVrbTVxNA' },
  // Google Form (check-in)
  { source: '/gcheckin', destination: 'https://docs.google.com/forms/d/e/1FAIpQLSdDZwbyzbQ3bUCiC81dLzsv_fL7VU7oYLYb-e_oPkTlUuNyOQ/viewform?usp=dialog' },
  // Google Form
  { source: '/gsq', destination: 'https://docs.google.com/forms/d/e/1FAIpQLSfbW4Z3LTzJm786o_E4clBXYV-8goD-AXtt-QhSICFBpD4FSA/viewform?usp=sharing&ouid=113594658812457300349' },
  // Notion page for "Build Your Own AI Agent Using Google Cloud and Vertex AI"
  { source: '/agent', destination: 'https://midnight-clover-912.notion.site/Build-Your-Own-AI-Agent-Using-Google-Cloud-and-Vertex-AI-1d9db46c194b8042a7aad1808ae259d6' },
  { source: '/q', destination: 'https://forms.gle/GQi5btfY1ZzQ2XUi7' },
  { source: '/next-js', destination: 'https://github.com/asudsc/next-js' },
  { source: '/resume', destination: 'https://forms.gle/kUnQtMUPVKLuktaD7' },
  { source: '/source', destination: 'https://github.com/asudsc/intro-to-android' },
  // Google Sheet
  { source: '/df', destination: 'https://docs.google.com/spreadsheets/d/11ulp85vPJiDDyZGH0XGxEmqB0BF6Dk86djFnBhLkEag/edit#gid=0' },
  { source: '/discord', destination: 'https://discord.gg/Ys9XNVhMD8' },
  // Google Doc (résumé review terms)
  { source: '/resume-tos', destination: 'https://docs.google.com/document/d/15Uu7XgsKzx-pn7num1-QEXn-0-sXWCWdB0wU_ATeg3Q/edit?usp=sharing' },
  // Zapp (Flutter in the browser) workshop starters
  { source: '/gemini', destination: 'https://zapp.run/edit/zn1i06lbn1j0?theme=dark&lazy=false' },
  { source: '/starter', destination: 'https://zapp.run/edit/zn1i06lbn1j0?theme=dark&lazy=false&entry=lib/main.dart&file=lib/main.dart' },
];

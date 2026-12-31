/* Everything the page says about Dhruv. Edit here to update the site. */
const CAL=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,0,0,0,7,2,10,0,0,14,12,0,0,0,0,0,0,4,23,0,0,0,0,0,0,0,6,3,2,6,0,1,0,0,0,0,0,0,3,0,0,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,10,4,0,0,0,0,5,0,0,10,1,5,1,0,1,0,0,0,0,1,2,0,0,0,0,15,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,2,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,10,0,0,2,0,5,6,3,0,0,6,16,12,13,11,2,7,4,2,0,0,1,1,0,0,0,0,0,0,4,0,0,1,2,0,0,7,3,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,16,10,7,3,9,0,1,13,15,28,7,0,0,2,3,0,0,0,0,2,0,5,0,0,2,2,15,2,3,4,21,17,14,23,8,13,10,2,6,7,8,12,4,8,7,8,3,3,7,2,2,2,6,3,4,3,2,2,2,0,8,5,8,2,5,0,2,15,0,2,4,5,2,6,2,2,2,2,2,0,2,0,2,2,2,0,0,0,0,0,0,2,2,0,0,2,2,0,0,1,2,0,8]; /* public commits per day, from START to 12 Dec 2026 */
const START = Date.UTC(2025, 11, 13);
const EMAIL = 'dhruvedition@gmail.com';

const SOCIALS = [
  { n: 'GitHub', at: '@dhruvgupta-og', logo: 'github', inv: 1, url: 'https://github.com/dhruvgupta-og', key: 'G',
    card: { h: 'dhruvgupta-og', bio: 'Building Zappit, RGPV Resources and Codexa', loc: 'Gwalior, India', s: [['41', 'Repositories'], ['22', 'Merged PRs']] } },
  { n: 'LinkedIn', at: '@dhruv-hereyo0', logo: 'linkedin', url: 'https://linkedin.com/in/dhruv-hereyo0', key: 'L' },
  { n: 'LeetCode', at: '@dhruvhereyo', logo: 'leetcode', url: 'https://leetcode.com/u/dhruvhereyo', key: 'T',
    card: { h: 'dhruvhereyo', bio: 'Solving in C++ · 50 Days Badge 2026', s: [['174', 'Solved']] } },
];

const EXPERIENCE = [
  { t: 'Zappit', r: 'Co-founder, lead engineer', d: 'April 2026 – Present', p: [
    'Campus food delivery where RC cars carry orders from on-campus cafes and stores to students, with no delivery staff.',
    'Designed the architecture: customer and store apps plus an admin panel on one Firebase backend, with role-based authentication and a full order lifecycle.',
    'Built real-time order sync with Firestore listeners, so stores see new orders as they are placed, and Razorpay for online payments.',
    'Built the React web app with menus, cart and checkout, and the Next.js marketing site that drives Android app downloads.' ] },
  { t: 'Freelance', r: 'Web developer', d: 'Part-time', p: [
    'Delivered 10+ websites and Shopify stores for e-commerce clients.',
    'Own each project end to end: requirements, build, deployment and handover.' ] },
  { t: 'GDG on Campus', r: 'Backend lead', d: 'ITM Gwalior', p: [
    'Built the GDG website for campus students.',
    'Organised 10+ workshops that reached 1,000+ students.' ] },
];

const WORK = [
  { t: 'Zappit', url: 'https://zappit.shop', st: 'Pre-launch', c: 'rgb(var(--spot))', pv: 'zappit',
    d: 'Campus food delivery by RC car. Students order from cafes on campus, stores see it instantly, and a car brings it over.',
    tags: ['react', 'nextjs', 'firebase', 'razorpay'], words: ['Real-time'], links: [['Website', 'https://zappit.shop']] },
  { t: 'RGPV Resources', url: 'https://rgpvpaper.in', st: 'Live', c: '#22a565', pv: 'rgpv',
    d: 'Exam prep for RGPV engineering students, with semester-wise notes and 200+ documents. Used by 2,000+ students on web and app.',
    tags: ['react', 'firebase', 'expo'], words: ['Admin panel'], links: [['GitHub', 'https://github.com/dhruvgupta-og/rgpv-official-app'], ['Live', 'https://rgpvpaper.in']] },
  { t: 'Codexa', url: 'https://github.com/dhruvgupta-og/codexa', st: 'Open source', c: 'rgb(var(--spot))', pv: 'codexa',
    d: 'Placement-prep tracker. Log DSA practice, set goals and follow your progress on a dashboard. Used by 100+ students.',
    tags: ['react', 'firebase'], words: ['Analytics'], links: [['GitHub', 'https://github.com/dhruvgupta-og/codexa']] },
];

const LOGOS = { react: 'React', nextjs: 'Next.js', firebase: 'Firebase', razorpay: 'Razorpay', expo: 'React Native (Expo)' };
const INVERT = ['nextjs', 'expo', 'express', 'github', 'vercel', 'render', 'razorpay'];

const STACK = [
  ['Frontend', 'Web and mobile interfaces', [['React', 'react'], ['Next.js', 'nextjs'], ['TypeScript', 'typescript'], ['JavaScript', 'javascript'], ['Tailwind CSS', 'tailwindcss'], ['Expo', 'expo'], ['HTML', 'html5'], ['CSS', 'css3']]],
  ['Backend', 'APIs, data and auth', [['Node.js', 'nodejs'], ['Express', 'express'], ['Firebase', 'firebase'], ['MongoDB', 'mongodb'], ['PostgreSQL', 'postgresql'], ['Razorpay', 'razorpay']]],
  ['Languages', 'Problem solving', [['C++', 'cplusplus']]],
  ['Ship', 'Build, test and deploy', [['Git', 'git'], ['GitHub', 'github'], ['Postman', 'postman'], ['VS Code', 'vscode'], ['Netlify', 'netlify'], ['Render', 'render'], ['Vercel', 'vercel']]],
];

const PRS = [
  ['zappit-web', 2, 'Update Next.js to 16.5.3 for security fixes', '2026-12-29'],
  ['rgpv-official-app', 20, 'Give the website the night desk theme', '2026-12-29'],
  ['rgpv-official-app', 19, 'Add college-wise mid sem papers (website + admin panel)', '2026-12-21'],
  ['rgpv-official-app', 18, 'Add CampusPrep-style study features to the website', '2026-12-21'],
  ['rgpv-official-app', 17, 'Redesign the website with a CampusPrep-style layout', '2026-12-21'],
  ['rgpv-official-app', 16, "Analyzer: read papers one by one so every subject fits Vercel's time limit", '2026-12-17'],
];

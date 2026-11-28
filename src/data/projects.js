// Every project Amer has built, finished or not. This is the single source for the work index.
//
// status:
//   live    the real thing is publicly running
//   demo    a static build hosted on GitHub Pages (no server, forms are not sent)
//   private not publicly hosted; shown with a screenshot or a title card
//   native  desktop software, game or engine work that does not run in a browser

const demo = (slug) => `https://amerkallajo.github.io/work/${slug}/`;
const repo = (name) => `https://github.com/amerkallajo/${name}`;
const image = (slug) => `/images/work/${slug}.webp`;

export const CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'client', label: 'Business websites' },
  { id: 'product', label: 'Products & platforms' },
  { id: 'dashboard', label: 'Dashboards & tools' },
  { id: 'game', label: 'Games' },
  { id: 'automation', label: 'AI & automation' },
];

export const STATUS_LABELS = {
  live: 'Live',
  demo: 'Live demo',
  private: 'Not hosted',
  native: 'Desktop',
};

export const PROJECTS = [
  // Business websites
  {
    id: 'afandi-group', title: 'Afandi Group', category: 'client', year: 2026, status: 'live', featured: true,
    summary: 'Arabic and English site for a Damascus architecture, interiors and real-estate group, with an animated observatory hero.',
    stack: ['React', 'TypeScript', 'Vite'], languages: 'AR / EN',
    url: demo('afandi-group'), domain: 'https://alafandi.pro/', image: image('afandi-group'),
  },
  {
    id: 'benfresh', title: 'BenFresh Reinigung', category: 'client', year: 2025, status: 'live', featured: true,
    summary: 'Cleaning company site in Cologne with a price calculator, contact forms and full legal pages.',
    stack: ['Next.js', 'React', 'TypeScript'], languages: 'DE',
    url: demo('benfresh'), domain: 'https://www.benfresh.de/', image: image('benfresh'),
  },
  {
    id: 'econic-media', title: 'Econic Media', category: 'client', year: 2026, status: 'demo', featured: true,
    summary: 'Website for my own web studio in three languages, with services, case studies and an email-first contact path.',
    stack: ['React', 'TypeScript', 'Three.js'], languages: 'EN / DE / AR',
    url: demo('econic-media'), domain: 'https://econicmedia.vercel.app/', domainLabel: 'Earlier version', image: image('econic-media'),
  },
  {
    id: 'tatiana-garder', title: 'Tatiana Garder Steuerberatung', category: 'client', year: 2026, status: 'demo', featured: true,
    summary: 'Tax adviser website with a fee calculator, appointment calendar, dark mode and a Russian version.',
    stack: ['React', 'TypeScript', 'Vite'], languages: 'DE / RU',
    url: demo('tatiana-garder'), image: image('tatiana-garder'),
  },
  {
    id: 'suz-reinigung', title: 'SUZ Reinigung', category: 'client', year: 2025, status: 'live',
    summary: 'Hotel and office cleaning site with a cost calculator, booking flow, service pages and a blog.',
    stack: ['React', 'TypeScript', 'Tailwind'], languages: 'DE',
    url: demo('suz-reinigung'), domain: 'https://suz-reinigung.vercel.app/', image: image('suz-reinigung'),
  },
  {
    id: 'rafah-school', title: 'Al-Rafah School', category: 'client', year: 2026, status: 'demo',
    summary: 'Admissions site for a girls’ secondary school. A separate private system handles classes and registrations.',
    stack: ['React', 'TypeScript', 'Vite'], languages: 'AR',
    url: demo('rafah-school'), image: image('rafah-school'),
  },
  {
    id: 'eyad', title: 'Eyad Alchaer', category: 'client', year: 2026, status: 'demo',
    summary: 'Bilingual sales page for a fitness coach’s ebook, with a checkout demo and legal pages.',
    stack: ['Next.js', 'TypeScript', 'Tailwind'], languages: 'AR / DE',
    url: demo('eyad'), image: image('eyad'),
  },
  {
    id: 'easy-food', title: 'Easy Food', category: 'client', year: 2026, status: 'live', featured: true,
    summary: 'Healthy takeaway concept in Damascus: brand identity, kitchen plans and an interactive 3D kitchen.',
    stack: ['HTML', 'CSS', '3D'], languages: 'AR',
    url: 'https://amerkallajo.github.io/easy-food/', source: repo('easy-food'), image: image('easy-food'),
  },
  {
    id: 'chef-light', title: 'Chef Light', category: 'client', year: 2026, status: 'demo',
    summary: 'Investor presentation site for a healthy fast-food concept before opening.',
    stack: ['Next.js', 'React', 'TypeScript'], languages: 'AR',
    url: demo('chef-light'), image: image('chef-light'),
  },
  {
    id: 'blue-sky', title: 'Blue Sky Syria strategy', category: 'client', year: 2026, status: 'demo',
    summary: 'Interactive media strategy for a travel agency: audit, content system and a 90-day plan.',
    stack: ['React', 'TypeScript', 'Research'], languages: 'AR',
    url: demo('blue-sky'), image: image('blue-sky'),
  },
  {
    id: 'damablitz', title: 'Damablitz', category: 'client', year: 2025, status: 'demo',
    summary: 'Electrical engineering company site with automation, switchgear and smart-building services.',
    stack: ['JavaScript', 'GSAP', 'Vite'], languages: 'AR / EN / DE',
    url: demo('damablitz'), image: image('damablitz'),
  },
  {
    id: 'unigate', title: 'UniGate Education', category: 'client', year: 2025, status: 'demo',
    summary: 'Study-abroad agency landing page for universities in Turkey, Cyprus and Georgia. Inner pages are unfinished.',
    stack: ['Next.js', 'React', 'TypeScript'], languages: 'AR / EN',
    url: demo('unigate'), image: image('unigate'),
  },
  {
    id: 'raseen-flow', title: 'Raseen Flow', category: 'client', year: 2026, status: 'demo',
    summary: 'Product site and conversation demo for following up real-estate enquiries over chat.',
    stack: ['React', 'TypeScript', 'Vite'], languages: 'AR',
    url: demo('raseen-flow'), image: image('raseen-flow'),
  },

  // Products and platforms
  {
    id: 'uae-tax', title: 'UAE Corporate Tax Engine', category: 'product', year: 2026, status: 'live', featured: true,
    summary: 'Client intake and qualification for accounting firms: guided assessment, scoring and a firm console.',
    stack: ['TypeScript', 'React', 'Cloudflare'], languages: 'EN / AR',
    url: 'https://amerkallajo.github.io/uae-tax-engine-demo/', domain: 'https://uae-tax-client-engine.econic.workers.dev/', source: repo('uae-tax-engine-demo'), image: image('uae-tax'),
  },
  {
    id: 'riwaq-medical', title: 'Riwaq Medical', category: 'product', year: 2026, status: 'demo', featured: true,
    summary: 'Clinic management: appointments, patients, doctors, accounts, invoices, inventory and online booking.',
    stack: ['React', 'TypeScript', 'Vite'], languages: 'AR / EN',
    url: demo('riwaq-medical'), image: image('riwaq-medical'),
  },
  {
    id: 'freela', title: 'Freela Syria', category: 'product', year: 2025, status: 'demo', featured: true,
    summary: 'Freelance marketplace for Syrian experts, with a landing site in two languages and expert listings.',
    stack: ['Next.js', 'TypeScript', 'Tailwind'], languages: 'AR / EN',
    url: demo('freela'), image: image('freela'),
  },
  {
    id: 'kadr', title: 'KADR', category: 'product', year: 2026, status: 'demo',
    summary: 'Marketplace concept matching video editors with creators by their work, ratings and availability.',
    stack: ['Next.js', 'React', 'TypeScript'], languages: 'AR / EN',
    url: demo('kadr'), image: image('kadr'),
  },
  {
    id: 'carsyr', title: 'CARSYR', category: 'product', year: 2026, status: 'demo',
    summary: 'Car repair and inspection marketplace for Damascus. The public site is hosted; signed-in areas need its server.',
    stack: ['Next.js', 'Prisma', 'TypeScript'], languages: 'AR',
    url: demo('carsyr'), image: image('carsyr'),
  },
  {
    id: 'sabone', title: 'Sabone Store', category: 'product', year: 2025, status: 'demo',
    summary: 'Storefront for natural soaps with product pages, search, wishlist, cart and an Arabic version.',
    stack: ['React', 'TypeScript', 'Vite'], languages: 'EN / AR',
    url: demo('sabone'), source: repo('sabone-landing-page'), image: image('sabone'),
  },
  {
    id: 'juzuri', title: 'Juzuri', category: 'product', year: 2025, status: 'demo',
    summary: 'Values-learning web app for children with lessons, quizzes, games and a parent area.',
    stack: ['React', 'TypeScript', 'Supabase'], languages: 'AR',
    url: demo('juzuri'), image: image('juzuri'),
  },
  {
    id: 'juzuri-app', title: 'Juzuri mobile', category: 'product', year: 2025, status: 'demo',
    summary: 'First mobile version of Juzuri, built with Expo and running here in the browser.',
    stack: ['React Native', 'Expo', 'TypeScript'], languages: 'AR',
    url: demo('juzuri-app'), image: image('juzuri-app'),
  },
  {
    id: 'muslim-check', title: 'Muslim Check', category: 'product', year: 2025, status: 'demo',
    summary: 'Private Islamic self-assessment with four quizzes. The AI guidance step needs its server.',
    stack: ['Next.js', 'TypeScript', 'next-intl'], languages: 'AR / EN',
    url: demo('muslim-check'), image: image('muslim-check'),
  },
  {
    id: 'mandantenfit', title: 'MandantenFit', category: 'product', year: 2026, status: 'private',
    summary: 'Client-intake decision system for tax firms, with fixed rules, fee ranges and a review dashboard.',
    stack: ['Next.js', 'Prisma', 'TypeScript'], languages: 'DE / EN',
    note: 'Local demo with fictional data.', image: image('mandantenfit'),
  },

  // Dashboards and tools
  {
    id: 'taxi-fuel', title: 'Road Cost', category: 'dashboard', year: 2026, status: 'live', featured: true,
    summary: 'Trip cost calculator with a map, saved cars, expenses and a journal. Works offline after the first load.',
    stack: ['JavaScript', 'PWA', 'Maps'], languages: 'AR / EN',
    url: 'https://amerkallajo.github.io/taxi-fuel-calculator/', source: repo('taxi-fuel-calculator'), image: image('taxi-fuel'),
  },
  {
    id: 'mizan', title: 'Mizan', category: 'dashboard', year: 2026, status: 'demo',
    summary: 'Crypto research workspace that simulates spot trading with virtual money, entirely in the browser.',
    stack: ['React', 'TypeScript', 'Vite'], languages: 'AR / EN',
    url: demo('mizan'), image: image('mizan'),
  },
  {
    id: 'gold-trading-lab', title: 'Gold Trading Lab', category: 'dashboard', year: 2026, status: 'demo',
    summary: 'Monitoring dashboard for gold-market research. Shows sample data and cannot place orders.',
    stack: ['React', 'TypeScript', 'Recharts'], languages: 'AR',
    url: demo('gold-trading-lab'), image: image('gold-trading-lab'),
  },
  {
    id: 'freela-admin', title: 'Freela admin', category: 'dashboard', year: 2025, status: 'demo',
    summary: 'Admin panel for the Freela marketplace: users, bookings, payments, disputes and reports. Sample data.',
    stack: ['Next.js', 'TypeScript', 'Recharts'], languages: 'AR',
    url: demo('freela-admin'), image: image('freela-admin'),
  },
  {
    id: 'freela-expert', title: 'Freela expert panel', category: 'dashboard', year: 2025, status: 'demo',
    summary: 'Freelancer workspace for services, bookings, earnings and messages. Sample data.',
    stack: ['Next.js', 'TypeScript', 'Tailwind'], languages: 'AR',
    url: demo('freela-expert'), image: image('freela-expert'),
  },
  {
    id: 'mohaseb', title: 'Mohaseb', category: 'dashboard', year: 2025, status: 'demo',
    summary: 'Point-of-sale and accounting desktop app at an early stage. The dashboard and users screens run here.',
    stack: ['Tauri', 'React', 'TypeScript'], languages: 'AR',
    url: demo('mohaseb'), image: image('mohaseb'),
  },
  {
    id: 'suz-contracts', title: 'SUZ contract generator', category: 'dashboard', year: 2025, status: 'demo',
    summary: 'Five-step employment contract builder with preview and PDF download for German contract types.',
    stack: ['JavaScript', 'PDF', 'PWA'], languages: 'DE',
    url: demo('suz-contracts'), image: image('suz-contracts'),
  },
  {
    id: 'download-manager', title: 'Personal Download Manager', category: 'dashboard', year: 2026, status: 'native',
    summary: 'Windows download manager with queues, scheduling, MP3 extraction and a Chrome extension.',
    stack: ['C#', '.NET', 'Chrome extension'], languages: 'EN / AR',
    image: image('download-manager'),
  },

  // Games
  {
    id: 'saltline', title: 'Saltline Online', category: 'game', year: 2026, status: 'live', featured: true,
    summary: 'Browser shooter extended with online free-for-all rooms and shareable invites.',
    stack: ['JavaScript', 'WebGL', 'WebSocket'], languages: 'EN',
    note: 'Builds on the original single-player game by Felix.',
    url: 'https://amerkallajo.github.io/saltline/', source: repo('saltline'), image: image('saltline'),
  },
  {
    id: 'saltline-unreal', title: 'Saltline for Unreal', category: 'game', year: 2026, status: 'native',
    summary: 'Port of the browser game to Unreal Engine with C++ gameplay and a packaged Windows build.',
    stack: ['Unreal Engine 5', 'C++'], languages: 'EN',
    note: 'Builds on the original game by Felix.', image: image('saltline-unreal'),
  },
  {
    id: 'breakwater', title: 'Breakwater', category: 'game', year: 2026, status: 'native',
    summary: 'Offline first-person battle royale prototype on an original island map.',
    stack: ['Unreal Engine 5', 'C++'], languages: 'EN',
    image: image('breakwater'),
  },

  // AI and automation
  {
    id: 'swarm', title: 'SWARM', category: 'automation', year: 2026, status: 'live', linkLabel: 'View code',
    summary: 'Outreach system that audits websites, scores leads and drafts email, with approval required before sending.',
    stack: ['TypeScript', 'MCP', 'SQLite'], languages: 'AR / DE / EN',
    source: repo('swarm'), image: null,
  },
  {
    id: 'trading-autopilot', title: 'AI trading research', category: 'automation', year: 2026, status: 'private',
    summary: 'Paper-trading research platform with a mission-control dashboard, risk limits and recorded experiments.',
    stack: ['Python', 'Docker', 'Dashboard'], languages: 'EN',
    note: 'Paper trading only.', image: image('trading-autopilot'),
  },
  {
    id: 'growth-intelligence', title: 'Growth Intelligence Console', category: 'automation', year: 2026, status: 'private',
    summary: 'Local review console that ranks website audits and prepares outreach drafts for a human decision.',
    stack: ['Kestra', 'Node.js', 'PostgreSQL'], languages: 'EN',
    note: 'Runs locally because it holds business contact data.', image: null,
  },
];

export const HOSTED_COUNT = PROJECTS.filter((project) => project.url).length;

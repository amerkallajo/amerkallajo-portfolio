// Client-facing selection. Only list working public demos, sites, games or
// documented source projects with verified examples. Preserve existing demo URLs.
const demo = (slug) => `https://amerkallajo.github.io/work/${slug}/`;
const repo = (name) => `https://github.com/amerkallajo/${name}`;
const image = (slug) => `/images/work/${slug}.webp`;

export const CATEGORIES = [
  { id: 'all' },
  { id: 'client' },
  { id: 'design' },
  { id: 'product' },
  { id: 'dashboard' },
  { id: 'game' },
];

export const PROJECTS = [
  {
    id: 'victory-garden', title: 'Victory Garden', category: 'client', year: 2026, status: 'demo',
    summary: 'An interactive 3D tour of Victory Garden in Damascus. Walk among the palms, follow the fountain lights at night and compare the model with drone footage.',
    stack: ['Three.js', 'WebGL', 'JavaScript'], languages: 'AR / EN / DE',
    url: demo('victory-garden'), source: repo('work/tree/main/victory-garden'), image: '/images/studio/victory-garden.webp',
  },
  {
    id: 'vantera', title: 'Vantera Sola GT', category: 'client', year: 2026, status: 'live',
    summary: 'An electric car showroom in three languages. Change the paint, wheels and upholstery, estimate driving range and share a priced specification.',
    stack: ['JavaScript', 'Canvas', 'SVG', 'WebP'], languages: 'AR / EN / DE',
    url: demo('vantera'), source: repo('work/tree/main/vantera'), image: '/images/studio/vantera.webp',
  },
  {
    id: 'kern', title: 'Kern Sports Medicine', category: 'client', year: 2026, status: 'demo',
    summary: 'A sports physician’s website in three languages. Study a running stride, plan a visit and save a proposed Munich time to your calendar.',
    stack: ['JavaScript', 'Canvas', 'SVG', 'iCalendar'], languages: 'AR / EN / DE',
    url: demo('kern'), source: repo('work/tree/main/kern'), image: '/images/studio/kern.webp',
  },
  {
    id: 'ovela', title: 'Ovela Dental Studio', category: 'client', year: 2026, status: 'demo',
    summary: 'A trilingual dental website. Compare first appointments, explore the layers of a tooth in 3D and take a personal list of questions to the dentist.',
    stack: ['JavaScript', 'WebGL', 'SVG', 'CSS'], languages: 'AR / EN / DE',
    url: demo('ovela'), source: repo('work/tree/main/ovela'), image: '/images/studio/ovela.webp',
  },
  {
    id: 'cima-lera', title: 'Cima Lèra', category: 'client', year: 2026, status: 'demo',
    summary: 'An independent hotel website in three languages. Compare suite floor plans, follow four illustrated walks and share a priced itinerary with a travel companion.',
    stack: ['JavaScript', 'SVG', 'Web Audio', 'iCalendar'], languages: 'AR / EN / DE',
    url: demo('cima-lera'), source: repo('work/tree/main/cima-lera'), image: '/images/studio/cima-lera.webp',
  },
  {
    id: 'cheflight', title: 'Chef Light', category: 'product', year: 2026, status: 'demo', interactive: true,
    summary: 'A pricing simulator for a healthy fast food concept. Pick a dish, adjust its price and see how many orders a kitchen needs to break even.',
    stack: ['Next.js', 'TypeScript', 'React'], languages: 'AR / EN / DE',
  },
  {
    id: 'personal-download-manager', title: 'Personal Download Manager', category: 'dashboard', year: 2026, status: 'demo', interactive: true,
    summary: 'A Windows download manager with a browser extension. Interrupt a simulated transfer, resume it from saved blocks and verify the recovered file.',
    stack: ['C#', '.NET', 'TypeScript'], languages: 'AR / EN / DE', source: repo('personal-download-manager'),
  },
  {
    id: 'rafah-school-management', title: 'Al-Rafah Admissions', category: 'dashboard', year: 2026, status: 'demo', interactive: true,
    summary: 'The staff side of school admissions. Review documents, schedule an interview and see how an admission changes seat availability. All applications are fictional.',
    stack: ['React', 'TypeScript', 'Netlify'], languages: 'AR / EN / DE', related: 'rafah-school',
  },
  {
    id: 'freela-landing-page', title: 'Freela Marketplace', category: 'product', year: 2025, status: 'demo', interactive: true,
    summary: 'An interactive marketplace for Syrian freelancers. Find a specialist, request a booking and switch to the freelancer’s inbox to accept it using sample profiles.',
    stack: ['Next.js', 'TypeScript', 'React'], languages: 'AR / EN / DE', related: 'freela-admin',
  },
  {
    id: 'unigate', title: 'UniGate', category: 'product', year: 2025, status: 'demo', interactive: true,
    summary: 'A study abroad concept. Filter fictional programmes by country, teaching language and budget, then compare two choices side by side.',
    stack: ['React', 'JavaScript', 'SVG'], languages: 'AR / EN / DE',
  },
  {
    id: 'damablitz', title: 'DamaBlitz', category: 'client', year: 2025, status: 'demo',
    summary: 'An industrial website with interactive scenes and a narrated film in three languages.',
    stack: ['JavaScript', 'SVG', 'CSS'], languages: 'AR / EN / DE',
    url: demo('damablitz'), image: image('damablitz'),
  },
  {
    id: 'afandi-group', title: 'Afandi Group', category: 'client', year: 2026, status: 'live',
    summary: 'Bilingual website for a Damascus architecture and real estate group. The demo presents four projects in an arched gallery.',
    stack: ['React', 'TypeScript', 'Vite'], languages: 'AR / EN',
    url: demo('afandi-group'), domain: 'https://alafandi.pro/', image: image('afandi-group'),
  },
  {
    id: 'tatiana-garder', title: 'Tatiana Garder Steuerberatung', category: 'client', year: 2026, status: 'demo',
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
    id: 'easy-food', title: 'Easy Food', category: 'client', year: 2026, status: 'live',
    summary: 'A takeaway restaurant concept combining brand identity, packaging, a menu and an interactive 3D kitchen.',
    stack: ['HTML', 'CSS', '3D'], languages: 'AR / EN',
    url: 'https://amerkallajo.github.io/easy-food/', source: repo('easy-food'), image: image('easy-food'),
  },
  {
    id: 'eyad', title: 'Eyad Alchaer', category: 'client', year: 2026, status: 'demo',
    summary: 'Bilingual sales page for a fitness coach’s ebook, with a checkout demo and legal pages.',
    stack: ['Next.js', 'TypeScript', 'Tailwind'], languages: 'AR / DE',
    url: demo('eyad'), image: image('eyad'),
  },
  {
    id: 'blue-sky', title: 'Blue Sky Syria strategy', category: 'client', year: 2026, status: 'demo',
    summary: 'Arabic tourism campaign plan with an English brief, content audit and 90-day publishing calendar.',
    stack: ['React', 'TypeScript', 'Research'], languages: 'AR',
    url: demo('blue-sky'), image: image('blue-sky'),
  },
  {
    id: 'rafah-school', title: 'Al-Rafah School', category: 'client', year: 2026, status: 'demo',
    summary: 'The public side of Al-Rafah School. Families can explore the school, review admissions requirements and read the brochure.',
    stack: ['React', 'TypeScript', 'Vite'], languages: 'AR',
    url: demo('rafah-school'), image: image('rafah-school'),
  },
  {
    id: 'raseen-flow', title: 'Raseen Flow', category: 'client', year: 2026, status: 'demo',
    summary: 'Product site and conversation demo for following up real-estate enquiries over chat.',
    stack: ['React', 'TypeScript', 'Vite'], languages: 'AR',
    url: demo('raseen-flow'), image: image('raseen-flow'),
  },
  {
    id: 'fc-adler', title: 'FC Adler', category: 'design', year: 2026, status: 'demo',
    summary: 'A fictional football club from crest to matchday. Customise the home shirt, download a fan print and explore the match poster, sample ticket and six German posts.',
    stack: ['SVG', 'JavaScript', 'Canvas'], languages: 'EN / DE / AR',
    url: 'https://amerkallajo.github.io/fc-adler/', image: '/fc-adler/stands.webp',
  },
  {
    id: 'kraftwerk', title: 'Kraftwerk Automotive', category: 'design', year: 2026, status: 'demo',
    summary: 'A fictional car detailing studio. See the identity on workwear, try the simulated paint comparison and explore six German posts and a winter campaign.',
    stack: ['SVG', 'JavaScript'], languages: 'EN / DE / AR',
    url: 'https://amerkallajo.github.io/kraftwerk/', image: '/kraftwerk/hero.webp',
  },
  {
    id: 'brutal-burger', title: 'Brutal Burger', category: 'design', year: 2026, status: 'demo',
    summary: 'An independent concept for a fictional burger shop. Explore its packaging, interactive menu and nine German launch posts.',
    stack: ['SVG', 'JavaScript'], languages: 'EN / DE / AR',
    url: 'https://amerkallajo.github.io/brutal-burger/', image: '/brutal-burger/pack.webp',
  },
  {
    id: 'rillo', title: 'Rillo citrus soda', category: 'design', year: 2026, status: 'demo',
    summary: 'An independent beverage identity concept. Compare three flavours across packaging, launch posters and colour palettes. Save the artwork as a PNG or the wordmark as an SVG.',
    stack: ['SVG', 'Canvas', 'JavaScript'], languages: 'EN / DE / AR',
    url: demo('rillo'), source: repo('work/tree/main/rillo'), image: image('rillo-pack'),
  },
  {
    id: 'riwaq-medical', title: 'Riwaq Medical', category: 'product', year: 2026, status: 'demo',
    summary: 'Clinic software for coordinating appointments, patient records, invoices and inventory using sample data.',
    stack: ['React', 'TypeScript', 'Vite'], languages: 'AR / EN',
    url: demo('riwaq-medical'), image: image('riwaq-medical'),
  },
  {
    id: 'sabone', title: 'Sabone Store', category: 'product', year: 2025, status: 'demo',
    summary: 'Storefront for natural soaps with product pages, search, wishlist, cart and an Arabic version.',
    stack: ['React', 'TypeScript', 'Vite'], languages: 'EN / AR',
    url: demo('sabone'), source: repo('sabone-landing-page'), image: image('sabone'),
  },
  {
    id: 'uae-tax', title: 'UAE Corporate Tax Engine', category: 'product', year: 2026, status: 'live',
    summary: 'Client intake for accounting firms with a guided assessment, prioritised enquiries and a dashboard using fictional records.',
    stack: ['TypeScript', 'React', 'Cloudflare'], languages: 'EN / AR',
    url: 'https://amerkallajo.github.io/uae-tax-engine-demo/', domain: 'https://uae-tax-client-engine.econic.workers.dev/', source: repo('uae-tax-engine-demo'), image: image('uae-tax'),
  },
  {
    id: 'juzuri', title: 'Juzuri', category: 'product', year: 2025, status: 'demo',
    summary: 'Values-learning web app for children with lessons, quizzes, games and a parent area.',
    stack: ['JavaScript', 'CSS', 'SVG'], languages: 'AR',
    url: demo('juzuri'), image: image('juzuri'),
  },
  {
    id: 'taxi-fuel', title: 'Road Cost', category: 'dashboard', year: 2026, status: 'live',
    summary: 'Trip cost calculator with a map, saved cars, expenses and a journal. Works offline after the first load.',
    stack: ['JavaScript', 'PWA', 'Maps'], languages: 'AR / EN',
    url: 'https://amerkallajo.github.io/taxi-fuel-calculator/', source: repo('taxi-fuel-calculator'), image: image('taxi-fuel'),
  },
  {
    id: 'freela-admin', title: 'Freela admin', category: 'dashboard', year: 2025, status: 'demo',
    summary: 'Admin panel for the Freela marketplace: users, bookings, payments, disputes and reports. Sample data.',
    stack: ['Next.js', 'TypeScript', 'Recharts'], languages: 'AR / EN',
    url: demo('freela-admin'), image: image('freela-admin'),
  },
  {
    id: 'suz-contracts', title: 'SUZ contract generator', category: 'dashboard', year: 2025, status: 'demo',
    summary: 'Five-step employment contract builder with preview and PDF download for German contract types.',
    stack: ['JavaScript', 'PDF', 'PWA'], languages: 'DE',
    url: demo('suz-contracts'), image: image('suz-contracts'),
  },
  {
    id: 'snowbell-cafe', title: 'Snowbell Café', category: 'game', year: 2026, status: 'live',
    summary: 'A browser game set in a snowy village. Seat guests, cook nine dishes and upgrade the café over twelve nights. On a phone, turn the screen sideways.',
    stack: ['JavaScript', 'HTML', 'CSS'], languages: 'EN / AR / DE',
    url: 'https://amerkallajo.github.io/snowbell-cafe/', source: repo('snowbell-cafe'), image: image('snowbell-cafe'),
  },
  {
    id: 'saltline', title: 'Saltline Online', category: 'game', year: 2026, status: 'live',
    summary: 'Browser shooter extended with online free-for-all rooms and shareable invites.',
    stack: ['JavaScript', 'WebGL', 'WebSocket'], languages: 'EN',
    note: 'Builds on the original single-player game by Felix.',
    url: 'https://amerkallajo.github.io/saltline/', source: repo('saltline'), image: image('saltline'),
  },
];

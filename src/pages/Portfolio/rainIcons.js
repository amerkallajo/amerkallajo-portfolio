// Each outline uses a 24 × 24 view box, round joins and a single, unfilled stroke.
export const rainIcons = {
  image: 'M2 4H22V20H2ZM2 17 9 10 14 15 16 13 22 19M19 9a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z',
  type: 'M3 8V4H21V8M12 4V20M8 20H16',
  command: 'M9 10H6a3 3 0 1 1 3-3v10a3 3 0 1 1-3-3h12a3 3 0 1 1-3 3V7a3 3 0 1 1 3 3Z',
  cube: 'M12 1 22 6V18L12 23 2 18V6ZM2 6 12 11 22 6M12 11V23',
  layers: 'M2 7 12 2 22 7 12 12ZM2 12 12 17 22 12M2 17 12 22 22 17',
  laptop: 'M4 3H20V17H4ZM2 17H22V20H2Z',
  database: 'M4 6a8 3 0 1 1 16 0 8 3 0 1 1-16 0ZM4 6V18a8 3 0 0 0 16 0V6M4 12a8 3 0 0 0 16 0',
  sliders: 'M3 6H21M3 12H21M3 18H21M7 4V8M16 10V14M10 16V20',
  play: 'M6 3 21 12 6 21Z',
  crop: 'M7 2V17H22M2 7H17V22',
  palette: 'M12 2A10 10 0 1 0 12 22C16 22 10 15 17 15S23 2 12 2ZM6 12h1m1-5h1m4-1h1m3 4h1',
  handles: 'M4 2h5v5H4ZM15 2h5v5h-5ZM4 17h5v5H4ZM15 17h5v5h-5ZM6 7v10M18 7v10M9 4h6M9 20h6',
  grid: 'M3 3h7v7H3ZM14 3h7v7h-7ZM3 14h7v7H3ZM14 14h7v7h-7Z',
  braces: 'M8 2C2 2 9 12 2 12 9 12 2 22 8 22M16 2C22 2 15 12 22 12 15 12 22 22 16 22',
  wand: 'M3 18 15 6 18 9 6 21ZM12 9 15 12M5 4V10M2 7H8M19 15V21M16 18H22M19 1V5M17 3H21',
  aperture: 'M2 12A10 10 0 1 1 22 12 10 10 0 1 1 2 12ZM6 4 11 13M16 3 11 12M22 11H12M18 20 13 11M8 21 13 12M2 13H12',
  phone: 'M7 2H17V22H7ZM11 19H13',
  terminal: 'M2 3H22V21H2ZM2 8H22M5 5.5H6M7 12 10 15 7 18M12 18H17',

  // Photography, illustration and media
  camera: 'M2 9Q2 7 4 7H7L9 4H15L17 7H20Q22 7 22 9V18Q22 20 20 20H4Q2 20 2 18ZM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM19 10h.2',
  lens: 'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0ZM18 12a6 6 0 1 1-12 0 6 6 0 1 1 12 0ZM9 12a3 3 0 0 1 3-3',
  bezier: 'M10 3H14V7H10ZM2 17H6V21H2ZM18 17H22V21H18ZM4 17Q4 8 10 5M14 5Q20 8 20 17M3 5H10M14 5H21M3 4V6M21 4V6',
  nib: 'M12 2 4 13 8 18H16L20 13ZM12 2V9M14 11a2 2 0 1 1-4 0 2 2 0 1 1 4 0ZM8 18V22H16V18',
  brush: 'M9 14C12 8 19 2 21 3S16 13 11 16M11 16C12 21 6 22 2 20 6 19 3 13 9 14Z',
  pencil: 'M3 21 4 16 17 3Q18 2 19 3L21 5Q22 6 21 7L8 20ZM14 6 18 10M4 16 8 20',
  contrast: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 2V22M15 5V19M18 7V17',
  droplet: 'M12 2Q5 10 5 14a7 7 0 1 0 14 0Q19 10 12 2ZM8 14Q8 17 11 18',
  pipette: 'M16 5 18 3Q19 2 21 3.5T21 7L18 10M12 5 19 12M14 7 5 16 4 20 8 19 17 10M2 22l2-2',
  video: 'M4 6H14Q16 6 16 8V16Q16 18 14 18H4Q2 18 2 16V8Q2 6 4 6ZM16 10 22 6V18L16 14',
  headphones: 'M3 16V12a9 9 0 0 1 18 0V16M3 13H7V21H5Q3 21 3 19ZM21 13H17V21H19Q21 21 21 19Z',
  waveform: 'M2 10V14M6 6V18M10 2V22M14 9V15M18 5V19M22 10V14',

  // Software and infrastructure
  code: 'M7 6 1.5 12 7 18M17 6 22.5 12 17 18M14 3 10 21',
  cursor: 'M4 2 21 13 13 14 9 21ZM13 14 18 21',
  monitor: 'M4 3H20Q22 3 22 5V15Q22 17 20 17H4Q2 17 2 15V5Q2 3 4 3ZM12 17V21M7 21H17',
  chip: 'M5 5H19V19H5ZM9 9H15V15H9ZM9 2V5M15 2V5M9 19V22M15 19V22M2 9H5M2 15H5M19 9H22M19 15H22',
  branch: 'M8 5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0ZM8 19a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0ZM21 5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0ZM5.5 7.5V16.5M18.5 7.5C18.5 14 9 10 6 16',
  cloud: 'M6 19a4.5 4.5 0 0 1 0-9 6.5 6.5 0 0 1 12.5-1A5 5 0 0 1 17 19Z',
  server: 'M3 4H21V10H3ZM3 14H21V20H3ZM6 7H7M6 17H7M17 7H18M17 17H18',
  window: 'M2 4H22V20H2ZM2 9H22M9 9V20M5 6.5H6M9 6.5H10',
  bot: 'M6 7H18Q21 7 21 10V17Q21 20 18 20H6Q3 20 3 17V10Q3 7 6 7ZM12 7V3M11 3H13M8 11V13M16 11V13M10 16H14M1 12V15M23 12V15',
  wifi: 'M2 8Q12-1 22 8M5 12Q12 5 19 12M8 16Q12 12 16 16M12 20h.1',
  link: 'M14 8 16 6A4 4 0 1 1 22 12L19 15Q16 18 13 15M10 16 8 18A4 4 0 0 1 2 12L5 9Q8 6 11 9M8 12H16',

  // Campaigns, strategy and business
  chart: 'M2 14H6V21H2ZM10 9H14V21H10ZM18 3H22V21H18Z',
  pie: 'M10 3A9 9 0 1 0 21 14H10ZM14 2V10H22A9 9 0 0 0 14 2Z',
  trend: 'M2 18 9 11 13 15 22 6M15 6H22V13',
  target: 'M21 11a9 9 0 1 1-8-8M17 12a5 5 0 1 1-5-5M12 12 18 6V3L21 1V4H23L21 6H18',
  megaphone: 'M2 9H7L19 4V18L7 13H2ZM7 9V13M4 13 6 20H10L8 14M22 9V13',
  briefcase: 'M4 7H20Q22 7 22 9V19Q22 21 20 21H4Q2 21 2 19V9Q2 7 4 7ZM8 7V3H16V7M2 11Q12 16 22 11M12 12V15',
  tag: 'M3 3H12L22 13 13 22 3 12ZM9 7.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0Z',
  bolt: 'M14 2 4 14H11L10 22 20 10H13Z',
  globe: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 2C6 6 6 18 12 22 18 18 18 6 12 2ZM2 12H22',
  idea: 'M9 17C9 13 5 13 5 9a7 7 0 1 1 14 0C19 13 15 13 15 17ZM9 20H15M11 22H13M12 17V12L9 9M12 12 15 9',

  // Play and discovery
  gamepad: 'M6 6H18Q21 6 21.5 11L22 17Q22 21 19 19L16 16H8L5 19Q2 21 2 17L2.5 11Q3 6 6 6ZM5 11H10M7.5 8.5V13.5M15 12h.2M18 10h.2',
  star: 'M12 2 15 9 22.5 9.5 17 14.5 18.5 22 12 18 5.5 22 7 14.5 1.5 9.5 9 9Z',
  heart: 'M12 21 4 13C-2 6 7 0 12 7 17 0 26 6 20 13Z',
  rocket: 'M6 13Q10 3 22 2 21 14 11 18ZM9 8 4 9 2 14 6 13M16 15 15 20 10 22 11 18M17 9a2 2 0 1 1-4 0 2 2 0 1 1 4 0ZM7 17 3 21',
  coffee: 'M3 8H17V15Q17 20 12 20H8Q3 20 3 15ZM17 9H19a3 3 0 0 1 0 6H17M6 5V3M10 5V2M14 5V3',
  compass: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM17 7 14 14 7 17 10 10Z',
  sparkles: 'M10 5Q11 12 18 13 11 14 10 21 9 14 2 13 9 12 10 5ZM19 2V8M16 5H22M19 17V21M17 19H21',

  // Communication and navigation
  mail: 'M2 5H22V19H2ZM2 5 12 13 22 5',
  chat: 'M5 4H19Q22 4 22 7V14Q22 17 19 17H11L5 22V17Q2 17 2 14V7Q2 4 5 4ZM7 10.5H8M12 10.5H13M17 10.5H18',
  send: 'M2 9 22 2 15 22 11 13ZM11 13 22 2',
  pin: 'M12 22Q4 14 4 10a8 8 0 0 1 16 0Q20 14 12 22ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
  book: 'M12 6Q7 3 2 5V19Q7 17 12 20 17 17 22 19V5Q17 3 12 6V20',
  calendar: 'M3 5H21V21H3ZM7 2V8M17 2V8M3 11H21M7 15H8M12 15H13M17 15H18',
  search: 'M17.5 10a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM15.5 15.5 22 22',
  folder: 'M2 5H9L12 8H22V20H2ZM2 11H22',
  file: 'M5 2H14L20 8V22H5ZM14 2V8H20M8 13H16M8 17H14',
  filter: 'M2 4H22L14 13V19L10 21V13Z',
};

export const iconSets = {
  hero: [
    'image', 'type', 'command', 'cube', 'layers', 'laptop', 'database', 'sliders', 'play',
    'crop', 'palette', 'handles', 'grid', 'braces', 'wand', 'aperture', 'phone', 'terminal',
    'bezier', 'gamepad', 'brush', 'code', 'target', 'sparkles', 'cursor', 'pie', 'headphones',
    'rocket', 'camera', 'trend', 'branch', 'idea', 'waveform', 'chip', 'megaphone', 'nib',
  ],
  work: [
    'briefcase', 'monitor', 'cube', 'chart', 'globe', 'rocket', 'camera', 'window',
    'compass', 'phone', 'layers', 'star', 'cursor', 'target', 'tag', 'image',
  ],
  demos: [
    'gamepad', 'play', 'rocket', 'bolt', 'headphones', 'star', 'cursor', 'video',
    'sparkles', 'cube', 'waveform', 'wand', 'bot', 'phone', 'sliders', 'heart',
  ],
  software: [
    'terminal', 'chip', 'window', 'code', 'laptop', 'database', 'branch', 'command',
    'cursor', 'monitor', 'cloud', 'phone', 'sliders', 'braces', 'grid', 'wifi',
  ],
  design: [
    'camera', 'bezier', 'palette', 'aperture', 'brush', 'contrast', 'image', 'nib',
    'lens', 'pipette', 'layers', 'type', 'crop', 'droplet', 'video', 'handles', 'pencil', 'wand',
  ],
  index: [
    'folder', 'grid', 'search', 'tag', 'filter', 'file', 'layers', 'briefcase',
    'book', 'link', 'window', 'image', 'sliders', 'calendar',
  ],
  services: [
    'megaphone', 'pie', 'target', 'chart', 'idea', 'trend', 'briefcase', 'globe',
    'cursor', 'pencil', 'bolt', 'code', 'nib', 'layers', 'tag', 'sparkles',
  ],
  about: [
    'coffee', 'compass', 'heart', 'pin', 'camera', 'headphones', 'book', 'star',
    'pencil', 'globe', 'gamepad', 'idea', 'chat', 'sparkles',
  ],
  api: [
    'braces', 'bot', 'chip', 'branch', 'server', 'code', 'database', 'cloud',
    'terminal', 'link', 'waveform', 'command', 'file', 'wifi',
  ],
  contact: [
    'send', 'chat', 'mail', 'pin', 'calendar', 'phone', 'globe', 'heart',
    'link', 'coffee', 'wifi', 'sparkles',
  ],
};

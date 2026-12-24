export type EventKind = 'Hackathon' | 'AI Challenge' | 'CTF' | 'Workshop' | 'Meetup' | 'Buildathon';
export type HubName = 'New Delhi' | 'Noida' | 'Gurugram' | 'Campus Tour';

export interface ClubEvent {
  id: string;
  title: string;
  kind: EventKind;
  city: HubName;
  dateShort: string;
  time: string;
  spot: string;
  host: string;
  capacity: number;
  baseTaken: number;
  accent: '#FFE033' | '#C4FF3E' | '#FF4FD8' | '#FFFBF0';
  blurb: string;
  perks: string[];
  bring: string[];
  image?: string;
  imageAlt?: string;
  lumaUrl?: string;
}

export interface BuildProject {
  id: string;
  title: string;
  maker: string;
  city: HubName;
  tag: string;
  image?: string;
  imageAlt?: string;
  frameBg: string;
  summary: string;
  story: string;
  stack: string[];
  baseHype: number;
  isIdeaCard?: boolean;
  demoUrl?: string;
}

/** Swap in your exact Typeform submission form URL here */
export const SUBMIT_BUILD_URL = 'https://typeform.com';

export interface HubCard {
  city: HubName;
  vibe: string;
  spot: string;
  meetDay: string;
  members: string;
  color: string;
  perk: string;
}

export const IMAGES = {
  heroFlash: '/src/assets/images/lgtm_delhi_hero_1798084893671.jpg',
  demoNight: '/src/assets/images/lgtm_campus_demo_1798084895731.jpg',
  robotCar: '/src/assets/images/project_robot_car_1798084535006.jpg',
  stickerLaptop: '/src/assets/images/project_sticker_laptop_1798084534346.jpg',
  synth: '/src/assets/images/artifact_synth_1798084138482.jpg',
  plotter: '/src/assets/images/artifact_plotter_1798084138866.jpg',
};

export const STAGE_IMAGES = {
  adobeHall: '/assets/aistudio/image_f79d6f15.png',
  orientation: '/assets/aistudio/orientation_2.jpg',
};

export const INITIAL_EVENTS: ClubEvent[] = [
  {
    id: 'lgtm-flagship-hack',
    title: 'LGTM Flagship Buildathon: 36 Hours of Real Shipping',
    kind: 'Hackathon',
    city: 'New Delhi',
    dateShort: 'JAN 17–18',
    time: '09:00 start',
    spot: 'Delhi NCR Main Campus Hall',
    host: 'LGTM Core Team',
    capacity: 250,
    baseTaken: 196,
    accent: '#FFE033',
    image: '/src/assets/images/lgtm_corporate_stage_1798085309046.jpg',
    imageAlt: 'LGTM builders gathered around a hands-on prototype at a campus event.',
    lumaUrl: 'https://lu.ma/lgtm-flagship-buildathon',
    blurb:
      'Flagship campus buildathon bringing student engineers together to integrate real partner APIs, ship live prototypes on stage, and earn direct feedback from founders.',
    perks: ['Free meals, chai & midnight snacks', 'Partner API credits & swag', 'Direct hiring & mentorship tables'],
    bring: ['Laptop + extension board', 'Student ID card', 'Ship-first attitude'],
  },
  {
    id: 'lgtm-ai-sprint',
    title: 'Agentic AI Challenge: Build, Eval & Demo Live',
    kind: 'AI Challenge',
    city: 'Gurugram',
    dateShort: 'JAN 24',
    time: '10:00–19:00',
    spot: 'CyberHub Community Loft',
    host: 'LGTM × Partner Labs',
    capacity: 120,
    baseTaken: 89,
    accent: '#FF4FD8',
    image: '/src/assets/images/lgtm_delhi_hero_1798084893671.jpg',
    imageAlt: 'LGTM community members posing together at a technology event.',
    lumaUrl: 'https://lu.ma/lgtm-agentic-ai-challenge',
    blurb:
      'No slide-deck wrappers. Build working AI agents and evaluation pipelines tested on real edge cases, then survive a 3-minute live stage demo without crashing.',
    perks: ['Live model credits on arrival', 'Hands-on review by AI engineers', 'Cash bounty for best eval suite'],
    bring: ['API-ready dev setup', 'One stubborn real-world problem'],
  },
  {
    id: 'lgtm-midnight-ctf',
    title: 'Break Everything: Live Security CTF Night',
    kind: 'CTF',
    city: 'Noida',
    dateShort: 'JAN 31',
    time: '17:00–23:00',
    spot: 'Sector 62 Campus Lab',
    host: 'LGTM Red Team',
    capacity: 90,
    baseTaken: 68,
    accent: '#C4FF3E',
    image: '/src/assets/images/event_midnight_demo_1798084536963.jpg',
    imageAlt: 'Laptop and prototype setup during a hands-on hardware demonstration.',
    lumaUrl: 'https://lu.ma/lgtm-security-ctf-night',
    blurb:
      'Web exploits, binary puzzles, reverse engineering, and OSINT traps projected live on the leaderboard wall. First team to clear the boss flag takes the trophy.',
    perks: ['Beginner-friendly warm-up track', 'Live scoreboard drama', 'Sticker packs for every flag'],
    bring: ['Laptop with Kali / VM or browser', 'Squad of 1–4 hackers'],
  },
  {
    id: 'lgtm-sdk-workshop',
    title: 'Zero-to-PR: Hands-On SDK & API Integration Sprint',
    kind: 'Workshop',
    city: 'Campus Tour',
    dateShort: 'FEB 07',
    time: '13:00–17:00',
    spot: 'Rotating NCR Engineering Campuses',
    host: 'LGTM Chapter Leads',
    capacity: 150,
    baseTaken: 102,
    accent: '#FFFBF0',
    image: '/assets/aistudio/orientation_2.jpg',
    imageAlt: 'Students seated in a classroom during a campus technical session.',
    lumaUrl: 'https://lu.ma/lgtm-zero-to-pr-sprint',
    blurb:
      'Partner teams bring fresh SDKs and APIs straight to student benches. Walk in from scratch, open a real merged pull request, and leave with verified dev feedback.',
    perks: ['Guaranteed merged PR walkthrough', 'Direct bug-bounty swag', 'Fast-track feedback loop with founders'],
    bring: ['GitHub account & laptop', 'Curiosity to poke docs until they break'],
  },
  {
    id: 'lgtm-demo-meetup',
    title: 'Delhi Builders Meetup & Open Demo Night',
    kind: 'Meetup',
    city: 'New Delhi',
    dateShort: 'FEB 14',
    time: '16:00–20:00',
    spot: 'Connaught Place Studio Loft',
    host: 'LGTM Core Team',
    capacity: 110,
    baseTaken: 74,
    accent: '#FFE033',
    image: '/src/assets/images/lgtm_campus_demo_1798084895731.jpg',
    imageAlt: 'A student demonstrating a prototype built with a 3D printer.',
    lumaUrl: 'https://lu.ma/lgtm-delhi-builders-meetup',
    blurb:
      'In-person technical talks, 3-minute live demos, and founder Q&A connecting student developers with teams building out of Delhi NCR.',
    perks: ['3-minute open demo slots', 'Speaker AMA & networking', 'Chai & snacks'],
    bring: ['Working side project if demoing', 'Notebook'],
  },
  {
    id: 'lgtm-india-buildathon',
    title: 'Founder Cohort Buildathon: Ship Your First Integration',
    kind: 'Buildathon',
    city: 'Gurugram',
    dateShort: 'FEB 21–23',
    time: 'Multi-day',
    spot: 'Online + Gurugram Finals',
    host: 'LGTM × Accelerator Partners',
    capacity: 200,
    baseTaken: 138,
    accent: '#C4FF3E',
    image: '/src/assets/images/hero_hackathon_flash_1798084533768.jpg',
    imageAlt: 'Students attending a technical workshop in a campus classroom.',
    lumaUrl: 'https://lu.ma/lgtm-founder-cohort-buildathon',
    blurb:
      'Multi-day product launch sprint where teams integrate accelerator startups’ APIs and SDKs, culminating in live demos and transparent DX reports.',
    perks: ['Sandbox credits & starter kits', 'Direct mentor review calls', 'Fast-track internship interviews'],
    bring: ['Team of 1–4 builders', 'API-ready dev environment'],
  },
];

export const INITIAL_BUILDS: BuildProject[] = [
  {
    id: 'bld-sprocket',
    title: 'Sprocket: Campus Maze Rover Built in 18 Hours',
    maker: 'Ananya & Kabir',
    city: 'New Delhi',
    tag: 'Hardware Sprint',
    image: IMAGES.robotCar,
    imageAlt: 'A team working together on a tabletop engineering prototype.',
    frameBg: '#7C3AED',
    summary:
      'Forty rainbow jumper wires, zero circuit diagram, and two cups of cutting chai at 3 AM. Somehow dodges obstacles and plays a victory chime on finish.',
    story:
      'We lost our mounting screws twice so the battery pack is legally classified as a structural yellow zip-tie experiment. Still cleared the final ramp live on stage.',
    stack: ['Arduino Uno', 'Ultrasonic Eyes', 'Yellow Zip Ties', 'Pure Chaos'],
    baseHype: 184,
  },
  {
    id: 'bld-matrix-desk',
    title: 'LED Wall That Roasts Bad Commit Messages',
    maker: 'Riya Sharma',
    city: 'Gurugram',
    tag: 'DevTool + Hardware',
    image: IMAGES.stickerLaptop,
    imageAlt: 'A laptop beside a prototype during a hands-on engineering build.',
    frameBg: '#FFE033',
    summary:
      'Hooks straight into GitHub webhooks. Push "final_final_fix" and the 64×32 RGB matrix publicly flames your entire team across the hackathon table.',
    story:
      'Built during an LGTM API sprint in four hours on a dare. Teams immediately started writing dramatic Shakespearean commit messages just to unlock nicer colors.',
    stack: ['GitHub Webhooks', 'Python', '64×32 RGB Matrix', 'Vinyl Stickers'],
    baseHype: 142,
  },
  {
    id: 'bld-walnut-synth',
    title: 'Pocket Noise Box (Zero Laptop Audio Rig)',
    maker: 'Aarav & Dev',
    city: 'Noida',
    tag: 'Maker Build',
    image: IMAGES.synth,
    imageAlt: 'Close-up of electronics and wiring on a prototype circuit.',
    frameBg: '#FF4FD8',
    summary:
      'A rechargeable backpack synthesizer built with chunky knobs and bright red patch cables so you can blast demo-night walkout music straight from the front row.',
    story:
      'Revision 1 accidentally picked up local FM radio whenever anyone touched the corner screw. We fixed the ground plane right before the judges walked over.',
    stack: ['RP2350 DSP', 'Aluminum Faceplate', 'Walnut Frame', 'USB-C PD'],
    baseHype: 129,
  },
  {
    id: 'bld-red-plotter',
    title: 'Sound-Reactive Pen Plotter for CTF Maps',
    maker: 'Meera Nair',
    city: 'Campus Tour',
    tag: 'Generative Art',
    image: IMAGES.plotter,
    imageAlt: 'Close-up of a 3D printer and its printed component.',
    frameBg: '#C4FF3E',
    summary:
      'Repurposed old 3D-printer rails into an ink-slinging drawing rig that turns live CTF solve spikes into physical red topographic posters.',
    story:
      'Every time someone popped a hard flag during the Noida night, the needle spiked right off the margin. We framed the messiest poster for the club wall.',
    stack: ['GRBL Firmware', 'NEMA 17 Steppers', 'Red Pigment Ink', 'Scoreboard API'],
    baseHype: 116,
  },
];

export const IDEA_FORMATS = [
  'AI Agent',
  'Security CTF Tool',
  'API Mashup App',
  'DevTool CLI',
  'Campus Utility',
  'Browser Extension',
  'Hardware Hack',
];

export const IDEA_TWISTS = [
  'that roasts your GitHub PRs live',
  'powered by a fresh partner SDK',
  'that explains campus notes like a meme',
  'with a dramatic force-push red button',
  'that survives bad hostel Wi-Fi',
  'controlled by voice in Hindi & English',
  'that turns error logs into lo-fi beats',
];

export const IDEA_VERDICTS = [
  'LGTM — Ship to prod!',
  'Needs 2 more cups of chai',
  'Zero sleep approved',
  'Force-push Friday ready',
  'Instant demo-night crowd pleaser',
  'Zero slides allowed',
];

export const HUB_CARDS: HubCard[] = [
  {
    city: 'New Delhi',
    vibe: 'Core chapter & flagship buildathons',
    spot: 'Delhi NCR HQ & partner campuses',
    meetDay: 'Weekly meetups + jams',
    members: '4,200+ Builders',
    color: '#FFE033',
    perk: 'Home of the 36-hr LGTM Flagship Hack',
  },
  {
    city: 'Noida',
    vibe: 'CTF nights & late-night coding squads',
    spot: 'Sector 62 & Gr. Noida belt',
    meetDay: 'Fridays + weekend sprints',
    members: '2,600+ Builders',
    color: '#C4FF3E',
    perk: 'Non-stop red-team & systems labs',
  },
  {
    city: 'Gurugram',
    vibe: 'AI sprints, founders & startup demos',
    spot: 'CyberHub & nearby campuses',
    meetDay: 'Saturdays + demo nights',
    members: '1,900+ Builders',
    color: '#FF4FD8',
    perk: 'Direct founder feedback & hiring tables',
  },
  {
    city: 'Campus Tour',
    vibe: 'Pop-up SDK workshops across India',
    spot: 'Partner colleges & accelerator drops',
    meetDay: 'Monthly execution sprints',
    members: '10,000+ Network',
    color: '#FFFBF0',
    perk: 'End-to-end execution for tech launches',
  },
];

export const SUPERPOWERS = [
  'PR Rubber Stamper',
  'Chai-Driven Compiler',
  'CTF Flag Goblin',
  '3AM Hotfix Hero',
  'API Doc Breaker',
  'Sticker Collector',
];

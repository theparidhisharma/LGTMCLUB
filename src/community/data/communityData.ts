export type EventKind = 'Hackathon' | 'AI Challenge' | 'CTF' | 'Workshop' | 'Meetup' | 'Buildathon';
export type HubName = 'Delhi NCR' | 'Bangalore' | 'Campus Tour' | 'Chandigarh' | 'New Delhi' | 'Noida' | 'Gurugram';

export interface ClubEvent {
  id: string;
  title: string;
  kind: EventKind;
  city: HubName;
  dateShort: string;
  time: string;
  spot: string;
  host: string;
  capacity?: number;
  baseTaken?: number;
  accent: '#FFE033' | '#C4FF3E' | '#FF4FD8' | '#FFFBF0';
  blurb: string;
  perks: string[];
  bring: string[];
  image?: string;
  imageAlt?: string;
  lumaUrl?: string;
  unstopUrl?: string;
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
  status?: 'ACTIVE' | 'UPCOMING';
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
  orientation: '/assets/aistudio/orientation_2_dabef32c.HEIC',
};

export const INITIAL_EVENTS: ClubEvent[] = [
  {
    id: 'hack-the-new-year-2027',
    title: 'Hack the New Year 2027',
    kind: 'Hackathon',
    city: 'Delhi NCR',
    dateShort: 'DEC 31 – JAN 02',
    time: '3-day build sprint',
    spot: 'Online',
    host: 'LGTM',
    accent: '#C4FF3E',
    blurb:
      'Start the new year by building. A three-day online hackathon to explore developer tools, experiment with Tavily and Nebius infrastructure, and turn an idea into a working project.',
    perks: [],
    bring: ['Your laptop', 'A project idea and curiosity to build'],
    lumaUrl: 'https://luma.com/w63qnqzi',
    unstopUrl: 'https://unstop.com/p/hack-the-new-year-2027-lgtm-1887611',
  },
  {
    id: 'builders-brews-bengaluru-jan-16',
    title: 'Builders & Brews — Bengaluru Edition',
    kind: 'Meetup',
    city: 'Bangalore',
    dateShort: 'JAN 16',
    time: 'See event registration for schedule',
    spot: 'Bengaluru',
    host: 'LGTM',
    accent: '#FF4FD8',
    blurb:
      'A chance to meet the people building around you. Join developers, student builders and founders for an in-person community gathering focused on conversations, ideas and what everyone is shipping.',
    perks: [],
    bring: ['Yourself', 'A project or idea to talk about'],
    lumaUrl: 'https://luma.com/builders-5jr3',
  },
  {
    id: 'nebius-builders-brews-delhi-jan-23',
    title: 'Nebius Builders & Brews — Delhi Edition',
    kind: 'Meetup',
    city: 'Delhi NCR',
    dateShort: 'JAN 23',
    time: 'See event registration for schedule',
    spot: 'Delhi NCR',
    host: 'LGTM × Nebius',
    accent: '#FFE033',
    blurb:
      'An in-person gathering for developers and student builders to connect, exchange ideas and explore the tools and infrastructure shaping what they build next.',
    perks: [],
    bring: ['Yourself', 'Questions, ideas or a project to share'],
    lumaUrl: 'https://luma.com/builders-csht',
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
    city: 'Delhi NCR',
    vibe: 'Core chapter & flagship buildathons',
    spot: 'Delhi NCR & partner campuses',
    meetDay: 'Weekly meetups + jams',
    status: 'ACTIVE',
    color: '#FFE033',
    perk: 'Home base for LGTM community buildathons',
  },
  {
    city: 'Bangalore',
    vibe: 'Builder meetups & collaborative builds',
    spot: 'Bengaluru',
    meetDay: 'Community events + build sessions',
    status: 'ACTIVE',
    color: '#C4FF3E',
    perk: 'A growing space for builders to meet and ship',
  },
  {
    city: 'Campus Tour',
    vibe: 'Pop-up workshops across India',
    spot: 'Partner colleges & campuses',
    meetDay: 'Across the academic year',
    status: 'ACTIVE',
    color: '#FFFBF0',
    perk: 'Hands-on sessions and campus activations',
  },
  {
    city: 'Chandigarh',
    vibe: 'A new builder community is on the way',
    spot: 'Chandigarh',
    meetDay: 'Chapter coming soon',
    status: 'UPCOMING',
    color: '#E9D5FF',
    perk: 'More details coming soon',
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

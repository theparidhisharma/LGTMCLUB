export type EventKind = 'Hackathon' | 'AI Challenge' | 'CTF' | 'Workshop' | 'Meetup' | 'Buildathon';
export type HubName = 'New Delhi' | 'Noida' | 'Gurugram' | 'Campus Tour' | 'Delhi NCR' | 'Bengaluru' | 'Online';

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
}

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

export const INITIAL_EVENTS: ClubEvent[] = [
  {
    id: 'hack-the-new-year-2027',
    title: 'Hack the New Year 2027',
    kind: 'Hackathon',
    city: 'Online',
    dateShort: 'DEC 31 – JAN 02',
    time: '3-day build sprint',
    spot: 'Online',
    host: 'LGTM',
    capacity: 1,
    baseTaken: 0,
    accent: '#C4FF3E',
    blurb: 'Kick off 2027 by building, experimenting, and shipping with the LGTM community. Explore Nebius and Tavily infrastructure during a three-day hackathon.',
    perks: ['Three days of building', 'Explore Nebius and Tavily infrastructure', 'Showcase what you ship'],
    bring: ['Laptop', 'Your build idea', 'Curiosity'],
    lumaUrl: 'https://luma.com/w63qnqzi',
    unstopUrl: 'https://unstop.com/p/hack-the-new-year-2027-lgtm-1887611',
  },
  {
    id: 'builders-brews-bengaluru-jan-16',
    title: 'Builders & Brews — Bengaluru Edition',
    kind: 'Meetup',
    city: 'Bengaluru',
    dateShort: 'JAN 16',
    time: 'Details on Luma',
    spot: 'Bengaluru',
    host: 'LGTM',
    capacity: 1,
    baseTaken: 0,
    accent: '#FF4FD8',
    blurb: 'A Bengaluru edition of Builders & Brews: bringing local builders together to meet, exchange ideas, and share what they are making.',
    perks: ['Meet fellow builders', 'Share works in progress', 'Community conversations'],
    bring: ['Yourself', 'A project or idea to share'],
    lumaUrl: 'https://luma.com/builders-5jr3',
  },
  {
    id: 'builders-brews-delhi-jan-23',
    title: 'Nebius Builders & Brews — Delhi Edition',
    kind: 'Meetup',
    city: 'Delhi NCR',
    dateShort: 'JAN 23',
    time: 'Details on Luma',
    spot: 'Delhi NCR',
    host: 'LGTM × Nebius',
    capacity: 1,
    baseTaken: 0,
    accent: '#FFE033',
    blurb: 'The Delhi edition of Nebius Builders & Brews — an evening for builders to connect, exchange ideas, and explore what they are shipping.',
    perks: ['Meet the local builder community', 'Connect with fellow makers', 'Explore the Nebius ecosystem'],
    bring: ['Yourself', 'A project or idea to share'],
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

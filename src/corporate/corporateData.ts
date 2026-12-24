export const CORP_IMAGES = {
  adobeHall: '/assets/aistudio/image_f79d6f15.png',
  orientation: '/assets/aistudio/lgtm-auditorium.webp',
};

export type FormatGroup = 'Build & Compete' | 'Launch & Adopt' | 'Community & Talent';

export interface ReelFrame {
  src: string;
  alt: string;
  caption: string;
  pan: 'zoom-in' | 'pan-right' | 'pan-left' | 'zoom-out';
}

export interface FormatItem {
  index: string;
  title: string;
  group: FormatGroup;
  line: string;
  /** Optional real MP4/WebM clip URL — automatically plays on hover when provided */
  videoUrl?: string;
  reelDuration: string;
  reelMeta: string;
  reelFrames: ReelFrame[];
}

export const ALL_EVENT_FORMATS: FormatItem[] = [
  {
    index: '01',
    title: 'Hackathons',
    group: 'Build & Compete',
    line: 'Flagship 24–36 hour sprints across Delhi NCR turning problem prompts into shipped live demos.',
    reelDuration: '0:12',
    reelMeta: '24–36 hrs · 250+ builders',
    reelFrames: [
      {
        src: '/src/assets/images/lgtm_corporate_stage_1798085309046.jpg',
        alt: 'A technology showcase booth at an event.',
        caption: 'Kickoff & problem reveal',
        pan: 'zoom-in',
      },
      {
        src: '/src/assets/images/hero_hackathon_flash_1798084533768.jpg',
        alt: 'Students working together during a campus technical session.',
        caption: 'Overnight build tables',
        pan: 'pan-right',
      },
      {
        src: '/src/assets/images/lgtm_campus_demo_1798084895731.jpg',
        alt: 'A student demonstrating a prototype at a campus event.',
        caption: 'Live stage demos & judging',
        pan: 'zoom-out',
      },
    ],
  },
  {
    index: '02',
    title: 'Buildathons & Challenges',
    group: 'Build & Compete',
    line: 'Focused multi-day build tracks with mentor check-ins, deeper prototypes, and judged finals.',
    reelDuration: '0:10',
    reelMeta: 'Multi-day · Mentor reviews',
    reelFrames: [
      {
        src: '/src/assets/images/hero_hackathon_flash_1798084533768.jpg',
        alt: 'A group of builders collaborating at a campus event.',
        caption: 'Track briefs & mentor pairing',
        pan: 'pan-left',
      },
      {
        src: '/src/assets/images/hero_workshop_1798084137048.jpg',
        alt: 'Participants working on a hardware prototype.',
        caption: 'Iterative hardware & code reviews',
        pan: 'zoom-in',
      },
      {
        src: '/src/assets/images/lgtm_corporate_stage_1798085309046.jpg',
        alt: 'A technology showcase at an event.',
        caption: 'Judged finals & prizes',
        pan: 'pan-right',
      },
    ],
  },
  {
    index: '03',
    title: 'AI Challenges',
    group: 'Build & Compete',
    line: 'Hands-on agent, RAG, and eval sprints exposing real model edge cases quickly.',
    reelDuration: '0:09',
    reelMeta: '1 day · Agents & evals',
    reelFrames: [
      {
        src: '/src/assets/images/lgtm_delhi_hero_1798084893671.jpg',
        alt: 'A group of builders at a technology event.',
        caption: 'Live model credits & starter kits',
        pan: 'zoom-in',
      },
      {
        src: '/src/assets/images/project_sticker_laptop_1798084534346.jpg',
        alt: 'A laptop connected to a hardware prototype.',
        caption: 'Stress-testing edge cases live',
        pan: 'pan-right',
      },
      {
        src: '/src/assets/images/lgtm_campus_demo_1798084895731.jpg',
        alt: 'A student demonstrating a prototype.',
        caption: '3-minute no-slide demos',
        pan: 'zoom-out',
      },
    ],
  },
  {
    index: '04',
    title: 'Security CTFs',
    group: 'Build & Compete',
    line: 'Live capture-the-flag arenas testing web, binary, and infra skills on a live board.',
    reelDuration: '0:11',
    reelMeta: '6 hrs · Live scoreboard',
    reelFrames: [
      {
        src: '/src/assets/images/event_midnight_demo_1798084536963.jpg',
        alt: 'Laptop and hardware setup during a technical demonstration.',
        caption: 'Midnight arena opens',
        pan: 'zoom-in',
      },
      {
        src: '/src/assets/images/artifact_plotter_1798084138866.jpg',
        alt: 'Close-up of a 3D printer mechanism.',
        caption: 'Web, binary & OSINT flags',
        pan: 'pan-left',
      },
      {
        src: '/src/assets/images/event_midnight_demo_1798084536963.jpg',
        alt: 'Builders gathered at a technology event.',
        caption: 'Boss flag showdown',
        pan: 'pan-right',
      },
    ],
  },
  {
    index: '05',
    title: 'Campus Workshops',
    group: 'Launch & Adopt',
    line: 'Practical technical sessions hosted directly inside engineering colleges across India.',
    reelDuration: '0:10',
    reelMeta: 'Half-day · On campus',
    reelFrames: [
      {
        src: '/assets/aistudio/orientation_2.jpg',
        alt: 'Packed two-tier Delhi engineering college auditorium during a campus session',
        caption: 'Two-tier campus auditoriums',
        pan: 'zoom-in',
      },
      {
        src: '/src/assets/images/hero_workshop_1798084137048.jpg',
        alt: 'Participants working together on a hands-on engineering build.',
        caption: 'Hands-on guided build labs',
        pan: 'pan-right',
      },
      {
        src: '/src/assets/images/gatherings_room_1798084140265.jpg',
        alt: 'Students attending a technical workshop.',
        caption: 'Live Q&A & code debugging',
        pan: 'zoom-out',
      },
    ],
  },
  {
    index: '06',
    title: 'API & SDK Sprints',
    group: 'Launch & Adopt',
    line: 'Put products, APIs, and SDKs straight into student repos for first installs and merged PRs.',
    reelDuration: '0:12',
    reelMeta: 'Hands-on · Merged PRs',
    reelFrames: [
      {
        src: '/src/assets/images/project_sticker_laptop_1798084534346.jpg',
        alt: 'Developer laptop workspace set up for API and SDK integration',
        caption: 'Zero-to-install sandbox setup',
        pan: 'pan-left',
      },
      {
        src: '/src/assets/images/artifact_synth_1798084138482.jpg',
        alt: 'Hardware and cable rig representing hands-on developer tinkering',
        caption: 'Real repos, real edge cases',
        pan: 'zoom-in',
      },
      {
        src: '/src/assets/images/lgtm_delhi_hero_1798084893671.jpg',
        alt: 'Developers celebrating working integrations on laptops',
        caption: 'Verified PRs & DX notes',
        pan: 'pan-right',
      },
    ],
  },
  {
    index: '07',
    title: 'Meetups & Speaker Nights',
    group: 'Community & Talent',
    line: 'High-energy in-person gatherings, demo nights, and recurring technical sessions.',
    reelDuration: '0:09',
    reelMeta: 'Evening · Open demos',
    reelFrames: [
      {
        src: '/src/assets/images/lgtm_campus_demo_1798084895731.jpg',
        alt: 'Builders gathered closely around a demo table watching a live prototype',
        caption: 'Open-floor prototype demos',
        pan: 'zoom-in',
      },
      {
        src: '/src/assets/images/gatherings_room_1798084140265.jpg',
        alt: 'A group of builders posing together at a technology event.',
        caption: 'Practitioner talks & AMAs',
        pan: 'pan-right',
      },
      {
        src: '/src/assets/images/lgtm_delhi_hero_1798084893671.jpg',
        alt: 'LGTM community members posing together at a technology event.',
        caption: 'Chai, intros & builder hangs',
        pan: 'zoom-out',
      },
    ],
  },
  {
    index: '08',
    title: 'Accelerator & Hiring Drives',
    group: 'Community & Talent',
    line: 'India launch execution for founder cohorts — signups, UX feedback, and talent worth hiring.',
    reelDuration: '0:11',
    reelMeta: 'Cohort · Talent & GTM',
    reelFrames: [
      {
        src: '/src/assets/images/lgtm_corporate_stage_1798085309046.jpg',
        alt: 'A technology showcase booth at an event.',
        caption: 'Founder cohort showcases',
        pan: 'pan-left',
      },
      {
        src: '/src/assets/images/gatherings_room_1798084140265.jpg',
        alt: 'LGTM community members posing together at a technology event.',
        caption: 'Candid UX & adoption feedback',
        pan: 'zoom-in',
      },
      {
        src: '/assets/images/aistudio/orientation_2.jpg',
        alt: 'Students seated in a classroom during a campus technical session.',
        caption: 'Curated talent shortlist',
        pan: 'pan-right',
      },
    ],
  },
];

export const ECOSYSTEM_PILLARS = [
  {
    index: '01',
    label: 'For Tech Companies & Founders',
    headline: 'Launch in India without starting from zero.',
    body: 'On-ground execution for startups, enterprises, and accelerator cohorts seeking early users, real developer feedback, signups, and local visibility.',
  },
  {
    index: '02',
    label: 'For Engineering Institutions',
    headline: 'Industry-backed programs on campus.',
    body: 'We partner with colleges across Delhi NCR to run practical hackathons, build challenges, and hands-on sessions tied to real tech stacks.',
  },
  {
    index: '03',
    label: 'For Student Builders',
    headline: 'Real tools, rooms, and outcomes.',
    body: 'Ship with live APIs and SDKs, learn beside practitioners, show demos on stage, and connect directly with engineering teams hiring.',
  },
];

export const PROCESS_STEPS = [
  {
    id: 'step-brief',
    number: '01',
    title: 'Brief',
    time: 'Week 1',
    summary: 'Set your goal — adoption, feedback, visibility, or hiring — and craft challenge tracks around your API, SDK, or platform.',
    outputs: ['Target campus list', 'Custom problem track', 'Fixed execution plan'],
  },
  {
    id: 'step-rollout',
    number: '02',
    title: 'Rollout',
    time: 'Weeks 2–3',
    summary: 'Activate our 10,000+ builder network across Delhi NCR campuses, screen registrations, and prep sandboxes and mentors.',
    outputs: ['Vetted builder roster', 'Co-branded launch page', 'Sandbox & docs prep'],
  },
  {
    id: 'step-run',
    number: '03',
    title: 'Execute',
    time: 'Event Day',
    summary: 'Our New Delhi ground crew runs venues, check-in, mentors, stage demos, AV, and recap capture end to end.',
    outputs: ['Full on-site ops', 'Live engineer feedback', 'Photo & video recap'],
  },
  {
    id: 'step-report',
    number: '04',
    title: 'Report',
    time: 'Week 4',
    summary: 'Transparent wrap-up covering real signups, shipped GitHub repos, candid developer feedback, and builders worth hiring.',
    outputs: ['Signups & reach report', 'Shipped projects & DX notes', 'Curated talent shortlist'],
  },
];

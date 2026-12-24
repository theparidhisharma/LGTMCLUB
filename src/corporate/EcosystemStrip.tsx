import { motion } from 'framer-motion';
import { ECOSYSTEM_PILLARS } from './corporateData';
import { Tilt3DCard } from './Tilt3DCard';

const DOODLE_BG = '/assets/aistudio/image_e73ad4ef.png';

/**
 * Hand-drawn monoline SVG sketches that animate stroke-by-stroke (pathLength)
 * on scroll into view, matching the purple ink doodle background.
 */
function CompaniesSketch() {
  return (
    <svg
      viewBox="0 0 112 84"
      fill="none"
      aria-hidden="true"
      className="w-28 h-20 overflow-visible"
    >
      {/* Orbit ring */}
      <motion.path
        d="M14 54 C 12 38, 46 22, 86 24 C 102 25, 108 34, 96 44"
        stroke="#7C3AED"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeDasharray="4 4"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 0.85 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
      />
      {/* Sketchy paper rocket */}
      <motion.path
        d="M36 58 L46 22 C49 14, 57 12, 62 18 L70 50 L54 46 Z"
        stroke="#DDD6FE"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.85, ease: 'easeInOut' }}
      />
      {/* Little window */}
      <motion.circle
        cx="53"
        cy="31"
        r="5.2"
        stroke="#A78BFA"
        strokeWidth="2"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      />
      {/* Left & right fins */}
      <motion.path
        d="M37 52 L26 60 L34 62 L40 56"
        stroke="#C4B5FD"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.4, delay: 0.5 }}
      />
      <motion.path
        d="M68 48 L79 54 L73 60 L65 55"
        stroke="#C4B5FD"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.4, delay: 0.55 }}
      />
      {/* Wavy thruster flame */}
      <motion.path
        d="M46 58 Q48 70 54 74 Q60 66 60 55"
        stroke="#A78BFA"
        strokeWidth="2"
        strokeLinecap="round"
        animate={{ scaleY: [1, 1.15, 0.92, 1] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '53px 56px' }}
      />
      {/* Twinkle 4-point star */}
      <motion.path
        d="M89 12 L91 18 L97 20 L91 22 L89 28 L87 22 L81 20 L87 18 Z"
        stroke="#DDD6FE"
        strokeWidth="1.5"
        strokeLinejoin="round"
        fill="#A78BFA"
        fillOpacity="0.35"
        animate={{ scale: [0.85, 1.15, 0.85], opacity: [0.55, 1, 0.55] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '89px 20px' }}
      />
      {/* Tiny dot star */}
      <circle cx="23" cy="24" r="2" fill="#A78BFA" opacity="0.7" />
    </svg>
  );
}

function CampusesSketch() {
  return (
    <svg
      viewBox="0 0 112 84"
      fill="none"
      aria-hidden="true"
      className="w-28 h-20 overflow-visible"
    >
      {/* Ground doodle wave */}
      <motion.path
        d="M10 66 Q32 62 56 66 T102 65"
        stroke="#7C3AED"
        strokeWidth="1.8"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.7 }}
      />
      {/* Roof triangle */}
      <motion.path
        d="M19 36 L56 17 L93 36 Z"
        stroke="#DDD6FE"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.8 }}
      />
      {/* Flag pole & fluttering pennant */}
      <motion.path
        d="M56 17 L56 5"
        stroke="#C4B5FD"
        strokeWidth="2"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.35, delay: 0.4 }}
      />
      <motion.path
        d="M56 6 Q65 4 71 9 Q65 13 56 12 Z"
        stroke="#A78BFA"
        strokeWidth="1.7"
        fill="#7C3AED"
        fillOpacity="0.45"
        animate={{ rotate: [-3, 5, -3] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '56px 9px' }}
      />
      {/* Sketchy pillars */}
      {[30, 46, 66, 82].map((x, idx) => (
        <motion.path
          key={x}
          d={`M${x} 38 L${x} 63`}
          stroke="#C4B5FD"
          strokeWidth="2.2"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.38, delay: 0.35 + idx * 0.08 }}
        />
      ))}
      {/* Base step */}
      <motion.path
        d="M22 64 L90 64"
        stroke="#DDD6FE"
        strokeWidth="2"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.5, delay: 0.5 }}
      />
      {/* Center arched door */}
      <motion.path
        d="M50 63 L50 51 C50 45, 62 45, 62 51 L62 63"
        stroke="#A78BFA"
        strokeWidth="1.9"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.5, delay: 0.55 }}
      />
      {/* Floating signal star */}
      <motion.path
        d="M95 16 L96.6 20.5 L101 22 L96.6 23.5 L95 28 L93.4 23.5 L89 22 L93.4 20.5 Z"
        stroke="#DDD6FE"
        strokeWidth="1.4"
        fill="#A78BFA"
        fillOpacity="0.3"
        animate={{ scale: [0.85, 1.15, 0.85], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 3.1, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
        style={{ transformOrigin: '95px 22px' }}
      />
    </svg>
  );
}

function BuildersSketch() {
  return (
    <svg
      viewBox="0 0 112 84"
      fill="none"
      aria-hidden="true"
      className="w-28 h-20 overflow-visible"
    >
      {/* Sketchy laptop screen */}
      <motion.rect
        x="24"
        y="20"
        width="62"
        height="36"
        rx="5"
        stroke="#DDD6FE"
        strokeWidth="2.1"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.8 }}
      />
      {/* Laptop base */}
      <motion.path
        d="M14 60 L96 60 L89 67 L21 67 Z"
        stroke="#C4B5FD"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.65, delay: 0.25 }}
      />
      {/* Cute blinking face inside laptop screen */}
      <motion.ellipse
        cx="45"
        cy="36"
        rx="2.6"
        ry="3.1"
        fill="#DDD6FE"
        animate={{ scaleY: [1, 1, 0.14, 1, 1] }}
        transition={{ duration: 3.8, repeat: Infinity, times: [0, 0.44, 0.47, 0.5, 1] }}
        style={{ transformOrigin: '45px 36px' }}
      />
      <motion.ellipse
        cx="65"
        cy="36"
        rx="2.6"
        ry="3.1"
        fill="#DDD6FE"
        animate={{ scaleY: [1, 1, 0.14, 1, 1] }}
        transition={{ duration: 3.8, repeat: Infinity, times: [0, 0.44, 0.47, 0.5, 1] }}
        style={{ transformOrigin: '65px 36px' }}
      />
      <motion.path
        d="M49 44 Q55 50 61 44"
        stroke="#A78BFA"
        strokeWidth="2.2"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.45, delay: 0.55 }}
      />
      {/* Hand-drawn code bracket floating left */}
      <motion.path
        d="M17 24 L11 30 L17 36"
        stroke="#A78BFA"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.45, delay: 0.45 }}
      />
      {/* Hand-drawn sparkle star rising right */}
      <motion.path
        d="M94 12 L96 18 L102 20 L96 22 L94 28 L92 22 L86 20 L92 18 Z"
        stroke="#DDD6FE"
        strokeWidth="1.5"
        strokeLinejoin="round"
        fill="#A78BFA"
        fillOpacity="0.4"
        animate={{ y: [0, -3, 0], scale: [0.9, 1.12, 0.9] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '94px 20px' }}
      />
      {/* Little scribbled underline motion arc */}
      <motion.path
        d="M28 73 Q55 77 82 72"
        stroke="#7C3AED"
        strokeWidth="1.6"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.6, delay: 0.65 }}
      />
    </svg>
  );
}

const SHORT_LABELS = [
  'Tech Companies',
  'Campuses',
  'Student Builders',
];

const SKETCHES = [CompaniesSketch, CampusesSketch, BuildersSketch];

export function EcosystemStrip() {
  return (
    <section className="relative overflow-hidden bg-[#0B0514] border-b border-[#7C3AED]/25 pt-20 pb-32 lg:pt-28 lg:pb-44">
      {/* User's Purple Hand-Drawn Maker Background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <img
          src={DOODLE_BG}
          alt=""
          className="w-full h-full object-cover object-bottom opacity-85"
        />
        {/* Soft gradient scrim so top text pops crisp while bottom doodles shine brightly */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(5,4,10,0.92) 0%, rgba(11,5,20,0.68) 42%, rgba(11,5,20,0.38) 78%, rgba(11,5,20,0.52) 100%)',
          }}
        />
      </div>

      <div className="relative z-10 max-w-[1240px] mx-auto px-5 sm:px-8">
        {/* Header with tiny hand-drawn underline squiggle */}
        <div className="max-w-2xl mb-14">
          <p className="font-mono text-xs text-[#C4B5FD] mb-2.5 tracking-wide">
            Three-sided ecosystem
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-white leading-[1.06]">
            Built where{' '}
            <span className="relative inline-block text-[#DDD6FE]">
              companies
              <svg
                viewBox="0 0 220 14"
                fill="none"
                aria-hidden="true"
                className="w-full h-3 -mt-1 overflow-visible"
              >
                <motion.path
                  d="M2 8 Q55 1 110 8 T218 6"
                  stroke="#A78BFA"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.7, delay: 0.15 }}
                />
              </svg>
            </span>
            , campuses, and builders meet.
          </h2>
        </div>

        {/* Playful Sketch-Loop Connector Arc (Desktop) */}
        <div aria-hidden="true" className="hidden md:block relative h-10 -mb-6 pointer-events-none">
          <svg
            viewBox="0 0 1160 56"
            fill="none"
            className="w-full h-full overflow-visible"
          >
            <motion.path
              d="M 190 46 Q 385 -6 580 42 Q 775 -6 970 46"
              stroke="#A78BFA"
              strokeWidth="1.8"
              strokeDasharray="6 6"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 0.75 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 1.2, ease: 'easeInOut' }}
            />
            {/* Arrowheads along the loop */}
            <motion.path
              d="M 382 14 L 392 17 L 385 25"
              stroke="#DDD6FE"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 0.9 }}
              viewport={{ once: true }}
              transition={{ delay: 0.65 }}
            />
            <motion.path
              d="M 772 14 L 782 17 L 775 25"
              stroke="#DDD6FE"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 0.9 }}
              viewport={{ once: true }}
              transition={{ delay: 0.95 }}
            />
          </svg>
        </div>

        {/* Three Hand-Drawn Glass-Plum Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {ECOSYSTEM_PILLARS.map((pillar, idx) => {
            const Sketch = SKETCHES[idx];
            return (
              <Tilt3DCard key={pillar.index} maxTilt={8}>
              <motion.article
                initial={{ opacity: 0, y: 22, rotate: idx === 0 ? -1 : idx === 2 ? 1 : 0 }}
                whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  type: 'spring',
                  stiffness: 180,
                  damping: 20,
                  delay: idx * 0.08,
                }}
                className="relative h-full rounded-2xl border border-[#8B75B8]/35 hover:border-[#C4B5FD]/70 bg-[#0D071B]/90 p-7 sm:p-8 flex flex-col justify-between shadow-[0_18px_40px_-20px_rgba(0,0,0,0.8)] transition-colors group"
              >
                {/* Tiny hand-drawn corner tick marks */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-3 right-3 text-[#A78BFA]/55 font-mono text-xs tabular-nums"
                >
                  {pillar.index}
                </span>

                <div>
                  {/* Animated Hand-Drawn Doodle Illustration */}
                  <div className="mb-5 flex items-center justify-start">
                    <Sketch />
                  </div>

                  {/* Clean single-line label so all 3 headlines align pixel-for-pixel */}
                  <p className="font-mono text-xs text-[#C4B5FD] mb-2">
                    {SHORT_LABELS[idx]}
                  </p>

                  <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-white leading-snug group-hover:text-[#DDD6FE] transition-colors">
                    {pillar.headline}
                  </h3>

                  <p className="text-sm text-white/70 leading-relaxed mt-3">
                    {pillar.body}
                  </p>
                </div>

                {/* Subtle sketchy bottom accent stroke */}
                <svg
                  viewBox="0 0 180 8"
                  fill="none"
                  aria-hidden="true"
                  className="w-24 h-2 mt-6 overflow-visible opacity-60 group-hover:opacity-100 transition-opacity"
                >
                  <path
                    d="M2 5 Q45 1 90 5 T178 4"
                    stroke="#A78BFA"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </motion.article>
              </Tilt3DCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}

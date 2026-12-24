import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import confetti from 'canvas-confetti';
import { ArrowRight, CheckCheck, Zap } from 'lucide-react';
import { IMAGES } from '../data/communityData';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  lgtmCount: number;
  onStampLgtm: () => void;
}

const REVIEW_QUIPS = [
  'LGTM! Approved & force-pushed to main. Good luck.',
  'Works on my hostel Wi-Fi. Ship it!',
  'Zero unit tests, 100% vibes. Approved.',
  'Merged straight before the pizza got cold.',
  'Chai level critical. Approving anyway.',
];

export function HeroSection({ lgtmCount, onStampLgtm }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const [quip, setQuip] = useState<string>('Psst — grab any sticker on this page & drag it around.');
  const [shakeKey, setShakeKey] = useState(0);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const photoRotate = useTransform(scrollYProgress, [0, 1], [2.5, -2.5]);
  const photoY = useTransform(scrollYProgress, [0, 1], [0, -32]);

  const fireLgtmStamp = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (rect.left + rect.width / 2) / window.innerWidth;
    const y = (rect.top + rect.height / 2) / window.innerHeight;

    confetti({
      particleCount: 60,
      spread: 75,
      origin: { x, y },
      colors: ['#FFE033', '#7C3AED', '#FF3B30', '#C4FF3E', '#FF4FD8'],
    });

    onStampLgtm();
    setShakeKey((k) => k + 1);
    setQuip(REVIEW_QUIPS[Math.floor(Math.random() * REVIEW_QUIPS.length)]);
  };

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative overflow-hidden bg-[#FFE033] bg-graph-paper border-b-[3px] border-[#111111]"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 pt-12 pb-16 lg:pt-16 lg:pb-24 relative">
        {/* Draggable Die-Cut Code Review Stickers */}
        <motion.div
          drag
          dragMomentum={false}
          whileDrag={{ scale: 1.12, rotate: -6, zIndex: 40 }}
          whileHover={{ scale: 1.06, rotate: -8 }}
          initial={{ scale: 0, rotate: -18 }}
          animate={{ scale: 1, rotate: -10 }}
          transition={{ type: 'spring', stiffness: 280, damping: 18, delay: 0.2 }}
          className="hidden lg:flex absolute top-8 right-[42%] z-20 px-4 py-2 bg-[#FF4FD8] text-[#111111] border-[3px] border-[#111111] shadow-hard-sm font-display font-extrabold text-sm cursor-grab active:cursor-grabbing select-none items-center gap-1.5"
        >
          <Zap className="w-4 h-4 fill-current" aria-hidden="true" />
          NO MERGE CONFLICTS
        </motion.div>

        <motion.div
          drag
          dragMomentum={false}
          whileDrag={{ scale: 1.12, rotate: 10, zIndex: 40 }}
          whileHover={{ scale: 1.06, rotate: 8 }}
          initial={{ scale: 0, rotate: 18 }}
          animate={{ scale: 1, rotate: 7 }}
          transition={{ type: 'spring', stiffness: 260, damping: 17, delay: 0.34 }}
          className="hidden lg:flex absolute bottom-10 right-6 z-20 px-4 py-2 bg-[#C4FF3E] text-[#111111] border-[3px] border-[#111111] shadow-hard-sm font-mono font-semibold text-xs cursor-grab active:cursor-grabbing select-none"
        >
          PR #404 · APPROVED
        </motion.div>

        <motion.div
          drag
          dragMomentum={false}
          whileDrag={{ scale: 1.12, rotate: -4, zIndex: 40 }}
          whileHover={{ scale: 1.08, rotate: -10 }}
          initial={{ scale: 0, rotate: -20 }}
          animate={{ scale: 1, rotate: -6 }}
          transition={{ type: 'spring', stiffness: 250, damping: 16, delay: 0.42 }}
          className="hidden xl:flex absolute bottom-8 left-[37%] z-20 w-24 h-24 rounded-full bg-[#7C3AED] text-[#FFE033] border-[3px] border-[#111111] shadow-hard-sm font-display font-extrabold text-xs text-center items-center justify-center leading-tight cursor-grab active:cursor-grabbing select-none p-2"
        >
          DELHI
          <br />
          NCR
          <br />
          10K+
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
          {/* Left Hero Column */}
          <div className="lg:col-span-6">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="font-mono text-xs sm:text-sm font-semibold text-[#111111] mb-4"
            >
              LGTMCLUB.IN · NEW DELHI &amp; DELHI NCR
            </motion.p>

            <motion.h1
              key={shakeKey}
              initial={shakeKey === 0 ? { opacity: 0, y: 24 } : { rotate: -2, scale: 1.03 }}
              animate={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
              transition={{ type: 'spring', stiffness: 320, damping: 20 }}
              className="font-display text-[clamp(3.1rem,7.2vw,5.6rem)] font-extrabold tracking-[-0.04em] leading-[0.94] text-[#111111]"
            >
              Ship code.
              <br />
              Break prod.
              <br />
              <span className="inline-block bg-[#FF3B30] text-[#FFFBF0] px-3.5 pb-1 border-[3px] border-[#111111] shadow-hard-sm -rotate-1 mt-1.5">
                LGTM.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="text-base sm:text-lg font-medium text-[#111111] leading-relaxed mt-6 max-w-lg"
            >
              <strong>Looks Good To Me</strong> — New Delhi&apos;s developer community bridging <strong>10,000+ student builders</strong>, engineering campuses, and tech companies through hackathons, AI challenges, CTFs, and API sprints.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.18 }}
              className="flex flex-wrap items-center gap-4 mt-8"
            >
              <a
                href="#programs"
                className="press-btn inline-flex items-center gap-2 px-6 py-3.5 text-base font-extrabold text-white bg-[#7C3AED] border-[3px] border-[#111111] shadow-hard whitespace-nowrap shrink-0"
              >
                Explore Programs
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={fireLgtmStamp}
                className="press-btn inline-flex items-center gap-2 px-5 py-3.5 text-base font-extrabold text-[#111111] bg-[#FFFBF0] border-[3px] border-[#111111] shadow-hard whitespace-nowrap shrink-0 cursor-pointer"
              >
                <CheckCheck className="w-5 h-5 text-[#FF3B30]" aria-hidden="true" />
                Stamp LGTM ({lgtmCount})
              </button>
            </motion.div>

            <p
              aria-live="polite"
              className="font-mono text-xs font-semibold text-[#111111] mt-5 min-h-[1.25rem]"
            >
              → {quip}
            </p>
          </div>

          {/* Right Hero Column: Authentic Delhi NCR flash hackathon photo */}
          <div className="lg:col-span-6 relative">
            <motion.div
              style={{ rotate: photoRotate, y: photoY }}
              whileHover={{ rotate: 0, scale: 1.015 }}
              transition={{ type: 'spring', stiffness: 220, damping: 20 }}
              className="border-[4px] border-[#111111] bg-[#FFFBF0] p-3 shadow-hard-lg"
            >
              <div className="overflow-hidden border-[3px] border-[#111111] bg-[#111111] aspect-[16/10]">
                <SafeImage
                  src={IMAGES.heroFlash}
                  alt="Indian college student developers cheering around a sticker-covered hackathon table in New Delhi with chai cups and breadboards."
                  fallbackLabel="LGTM Club New Delhi Hackathon"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="pt-3 flex items-center justify-between gap-4 font-mono text-xs font-semibold text-[#111111]">
                <span>NEW DELHI · CAMPUS HACKATHON</span>
                <span className="tabular-nums">10,000+ COMMUNITY</span>
              </div>
            </motion.div>

            <motion.svg
              animate={{ rotate: 360 }}
              transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
              viewBox="0 0 100 100"
              aria-hidden="true"
              className="hidden sm:block absolute -top-7 -left-6 w-16 h-16 pointer-events-none"
            >
              <path
                d="M50 2 L61 36 L96 36 L68 58 L79 92 L50 71 L21 92 L32 58 L4 36 L39 36 Z"
                fill="#FF3B30"
                stroke="#111111"
                strokeWidth="5"
                strokeLinejoin="round"
              />
            </motion.svg>
          </div>
        </div>
      </div>
    </section>
  );
}

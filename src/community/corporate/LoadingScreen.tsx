import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { STAGE_IMAGES } from '../data/communityData';

interface LoadingScreenProps {
  onComplete: () => void;
}

/**
 * Pixel-locked kinetic wordmark intro for LGTM.
 * 1) Outlined "LGTM" fills smoothly with electric purple while the cute mascot keycap hops onto "M".
 * 2) A crisp horizontal film strip flashes both real uncropped auditorium photos beneath.
 * 3) The obsidian curtain glides upward with a razor-thin purple edge straight onto the hero.
 */
export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [filled, setFilled] = useState(false);
  const [reelVisible, setReelVisible] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const doneRef = useRef(false);
  const timersRef = useRef<number[]>([]);

  const finishNow = useCallback(() => {
    if (doneRef.current) return;
    doneRef.current = true;
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    setLeaving(true);
    timersRef.current.push(window.setTimeout(onComplete, 620));
  }, [onComplete]);

  useEffect(() => {
    const t = timersRef.current;
    t.push(window.setTimeout(() => setFilled(true), 100));
    t.push(window.setTimeout(() => setReelVisible(true), 760));
    t.push(window.setTimeout(finishNow, 1780));

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        finishNow();
      }
    };
    window.addEventListener('keydown', onKey);

    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      window.removeEventListener('keydown', onKey);
    };
  }, [finishNow]);

  return (
    <motion.div
      onClick={finishNow}
      initial={{ y: '0%' }}
      animate={{ y: leaving ? '-100%' : '0%' }}
      transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
      role="dialog"
      aria-label="Opening LGTM"
      className="fixed inset-0 z-[100] bg-[#05040A] select-none overflow-hidden cursor-pointer flex flex-col items-center justify-center border-b border-[#7C3AED]/60"
    >
      {/* Subtle matte ambient depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[420px] rounded-full bg-[#7C3AED]/[0.07] blur-[140px]"
      />

      {/* Fine Background Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.1]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(167,139,250,0.28) 1px, transparent 1px), linear-gradient(to bottom, rgba(167,139,250,0.28) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      {/* Center Pixel-Locked Wordmark + Cute Mascot Hop */}
      <div className="relative z-10 flex flex-col items-center px-6">
        <div className="relative inline-block leading-none">
          {/* Base Outlined Wordmark */}
          <span
            aria-hidden="true"
            className="block font-display font-extrabold tracking-[-0.055em] leading-[1] text-[clamp(4.5rem,18vw,13rem)] text-transparent"
            style={{ WebkitTextStroke: '1.5px rgba(255,255,255,0.2)' }}
          >
            LGTM
          </span>

          {/* Exact-Matched Purple Flood Fill Overlay */}
          <motion.span
            initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
            animate={{
              clipPath: filled ? 'inset(0% 0% 0% 0%)' : 'inset(100% 0% 0% 0%)',
            }}
            transition={{ duration: 0.72, ease: [0.65, 0, 0.35, 1] }}
            className="block absolute left-0 top-0 w-full h-full font-display font-extrabold tracking-[-0.055em] leading-[1] text-[clamp(4.5rem,18vw,13rem)] text-[#7C3AED]"
          >
            LGTM
          </motion.span>

          {/* Cute Blinking Mascot Hops on Top-Right Corner of the Wordmark */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, y: -44, scale: 0.7, rotate: -14 }}
            animate={{
              opacity: filled ? 1 : 0,
              y: filled ? 0 : -44,
              scale: filled ? 1 : 0.7,
              rotate: filled ? 10 : -14,
            }}
            transition={{ type: 'spring', stiffness: 320, damping: 16, delay: 0.48 }}
            className="hidden sm:block absolute -top-6 -right-8 w-12 h-12 md:w-14 md:h-14 pointer-events-none"
          >
            <svg viewBox="0 0 80 80" className="w-full h-full">
              <rect x="10" y="18" width="60" height="54" rx="14" fill="#4C1D95" />
              <path d="M18 22 L24 6 L34 20 Z" fill="#A78BFA" />
              <path d="M62 22 L56 6 L46 20 Z" fill="#A78BFA" />
              <rect x="10" y="12" width="60" height="52" rx="14" fill="#A78BFA" />
              <motion.ellipse
                cx="29"
                cy="35"
                rx="4.2"
                ry="5"
                fill="#05040A"
                animate={{ scaleY: [1, 1, 0.12, 1] }}
                transition={{ duration: 1.6, times: [0, 0.65, 0.74, 0.85] }}
                style={{ transformOrigin: '29px 35px' }}
              />
              <motion.ellipse
                cx="51"
                cy="35"
                rx="4.2"
                ry="5"
                fill="#05040A"
                animate={{ scaleY: [1, 1, 0.12, 1] }}
                transition={{ duration: 1.6, times: [0, 0.65, 0.74, 0.85] }}
                style={{ transformOrigin: '51px 35px' }}
              />
              <circle cx="30.5" cy="33" r="1.4" fill="#FFFFFF" />
              <circle cx="52.5" cy="33" r="1.4" fill="#FFFFFF" />
              <path
                d="M35 44 Q40 49 45 44"
                fill="none"
                stroke="#05040A"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
            </svg>
          </motion.div>
        </div>

        {/* Crisp Real-Photo Uncropped Contact Strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: reelVisible ? 1 : 0, y: reelVisible ? 0 : 18 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mt-7 sm:mt-8 w-[min(92vw,760px)] flex items-center gap-3"
        >
          <div className="flex-[1.82] rounded-lg overflow-hidden border border-white/15 bg-[#0C0915] p-1">
            <div className="w-full aspect-[1766/437] overflow-hidden rounded-md">
              <img
                src={STAGE_IMAGES.adobeHall}
                alt="Packed Adobe auditorium"
                className="w-full h-full object-contain block brightness-95 contrast-[1.06] saturate-[0.82]"
              />
            </div>
          </div>
          <div className="hidden sm:block flex-1 rounded-lg overflow-hidden border border-[#A78BFA]/30 bg-[#0C0915] p-1">
            <div className="w-full aspect-[1800/812] overflow-hidden rounded-md">
              <img
                src={STAGE_IMAGES.orientation}
                alt="Packed campus orientation auditorium"
                className="w-full h-full object-contain block brightness-95 contrast-[1.06] saturate-[0.82]"
              />
            </div>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: filled ? 1 : 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
          className="mt-5 font-mono text-xs text-white/50 tracking-wide"
        >
          Looks Good To Me · New Delhi
        </motion.p>
      </div>

      {/* Subtle Skip Action */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          finishNow();
        }}
        className="fixed bottom-6 right-6 z-20 font-mono text-xs text-white/40 hover:text-white transition-colors cursor-pointer"
      >
        Skip →
      </button>
    </motion.div>
  );
}

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import confetti from 'canvas-confetti';

export type MascotMood = 'idle' | 'happy' | 'curious' | 'working' | 'waving';
export type MascotSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type BubbleSide = 'left' | 'top' | 'right';

const BOOPS = ['lgtm.', 'shipped!', 'approved ✓', 'clean pr', 'nice.', 'let’s build!'];

const SIZE_CLASSES: Record<MascotSize, string> = {
  xs: 'w-7 h-7',
  sm: 'w-10 h-10',
  md: 'w-12 h-12',
  lg: 'w-16 h-16',
  xl: 'w-20 h-20',
};

const BUBBLE_POSITIONS: Record<BubbleSide, string> = {
  left: 'right-[calc(100%+10px)] top-1/2 -translate-y-1/2',
  right: 'left-[calc(100%+10px)] top-1/2 -translate-y-1/2',
  top: 'bottom-[calc(100%+8px)] left-1/2 -translate-x-1/2',
};

export interface LgtmMascotProps {
  size?: MascotSize;
  mood?: MascotMood;
  trackCursor?: boolean;
  bubbleSide?: BubbleSide;
  /** Optional external speech text shown briefly when changed or hovered */
  hint?: string | null;
  interactive?: boolean;
  /** Disable idle bob (useful when parent positions the mascot inside a track or peeking edge) */
  still?: boolean;
  className?: string;
  onBoop?: () => void;
}

/**
 * Signature interactive purple keycap-cat mascot for LGTM.
 * Supports cursor-tracking eyes, expressive moods, ear twitches, waving hand,
 * squash-and-stretch click feedback, and tiny purple confetti pops.
 */
export function LgtmMascot({
  size = 'md',
  mood = 'idle',
  trackCursor = false,
  bubbleSide = 'left',
  hint = null,
  interactive = true,
  still = false,
  className = '',
  onBoop,
}: LgtmMascotProps) {
  const [boopCount, setBoopCount] = useState(0);
  const [boopMsg, setBoopMsg] = useState<string | null>(null);
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 });
  const [happyBurst, setHappyBurst] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  // Gentle cursor-tracking pupils
  useEffect(() => {
    if (!trackCursor || reduceMotion) {
      setEyeOffset({ x: 0, y: 0 });
      return;
    }

    const handleMove = (e: MouseEvent) => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy) || 1;
      const maxMove = 2.6;
      const factor = Math.min(1, dist / 240);
      setEyeOffset({
        x: (dx / dist) * maxMove * factor,
        y: (dy / dist) * maxMove * factor,
      });
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, [trackCursor, reduceMotion]);

  const handleBoop = (e: React.MouseEvent<HTMLElement>) => {
    if (!interactive) return;
    const rect = e.currentTarget.getBoundingClientRect();
    confetti({
      particleCount: 28,
      spread: 60,
      origin: {
        x: (rect.left + rect.width / 2) / window.innerWidth,
        y: (rect.top + rect.height / 2) / window.innerHeight,
      },
      colors: ['#7C3AED', '#A78BFA', '#DDD6FE', '#FFFFFF'],
    });
    const next = BOOPS[boopCount % BOOPS.length];
    setBoopCount((c) => c + 1);
    setBoopMsg(next);
    setHappyBurst(true);
    onBoop?.();
    window.setTimeout(() => setHappyBurst(false), 950);
    window.setTimeout(() => setBoopMsg((cur) => (cur === next ? null : cur)), 1350);
  };

  const activeMood: MascotMood = happyBurst ? 'happy' : mood;
  const visibleMsg = boopMsg || hint;

  const idleAnimate =
    still || reduceMotion
      ? undefined
      : activeMood === 'happy'
      ? { y: [0, -7, 0, -4, 0], rotate: [0, -4, 4, 0] }
      : activeMood === 'working'
      ? { y: [0, 2, 0] }
      : { y: [0, -4, 0] };

  const idleTransition =
    activeMood === 'happy'
      ? { duration: 0.7, ease: 'easeInOut' as const }
      : activeMood === 'working'
      ? { duration: 0.85, repeat: Infinity, ease: 'easeInOut' as const }
      : { duration: 3.2, repeat: Infinity, ease: 'easeInOut' as const };

  const mascotSvg = (
    <svg viewBox="0 0 88 84" className="w-full h-full overflow-visible" aria-hidden="true">
          {/* Tiny animated waving paw on the side when waving */}
          {activeMood === 'waving' && (
            <motion.g
              style={{ transformOrigin: '72px 46px' }}
              animate={reduceMotion ? undefined : { rotate: [0, 22, -10, 22, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 0.8, ease: 'easeInOut' }}
            >
              <circle cx="77" cy="40" r="7.5" fill="#8B5CF6" stroke="#4C1D95" strokeWidth="2.5" />
              <circle cx="77" cy="39" r="2.2" fill="#DDD6FE" />
            </motion.g>
          )}

          {/* Bottom keycap 3D shadow base */}
          <rect x="10" y="20" width="60" height="54" rx="14" fill="#4C1D95" />

          {/* Expressive cat ears with subtle twitch */}
          <motion.path
            d="M18 24 L24 6 L34 22 Z"
            fill="#7C3AED"
            style={{ transformOrigin: '26px 22px' }}
            animate={
              reduceMotion
                ? undefined
                : { rotate: [0, 0, -8, 4, 0, 0] }
            }
            transition={{ duration: 5, repeat: Infinity, times: [0, 0.72, 0.76, 0.8, 0.84, 1] }}
          />
          <motion.path
            d="M62 24 L56 6 L46 22 Z"
            fill="#7C3AED"
            style={{ transformOrigin: '54px 22px' }}
            animate={
              reduceMotion
                ? undefined
                : { rotate: [0, 0, 8, -4, 0, 0] }
            }
            transition={{ duration: 5, repeat: Infinity, times: [0, 0.74, 0.78, 0.82, 0.86, 1] }}
          />

          {/* Main keycap face */}
          <rect x="10" y="14" width="60" height="52" rx="14" fill="#7C3AED" />
          <rect x="14" y="18" width="52" height="44" rx="10" fill="#8B5CF6" />

          {/* Subtle glossy top rim */}
          <path
            d="M22 22 H58"
            stroke="#C4B5FD"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.55"
          />

          {/* Face expressions group shifting subtly toward cursor */}
          <g
            style={{
              transform: `translate(${eyeOffset.x.toFixed(2)}px, ${eyeOffset.y.toFixed(2)}px)`,
              transition: 'transform 120ms ease-out',
            }}
          >
            {activeMood === 'happy' ? (
              <>
                <path
                  d="M24 37 Q29 30 34 37"
                  fill="none"
                  stroke="#070709"
                  strokeWidth="3.6"
                  strokeLinecap="round"
                />
                <path
                  d="M46 37 Q51 30 56 37"
                  fill="none"
                  stroke="#070709"
                  strokeWidth="3.6"
                  strokeLinecap="round"
                />
                {/* Happy blush ovals */}
                <ellipse cx="22" cy="43" rx="3.4" ry="1.8" fill="#DDD6FE" opacity="0.7" />
                <ellipse cx="58" cy="43" rx="3.4" ry="1.8" fill="#DDD6FE" opacity="0.7" />
              </>
            ) : activeMood === 'working' ? (
              <>
                {/* Focused eyes */}
                <rect x="24" y="34" width="10" height="5.5" rx="2.7" fill="#070709" />
                <rect x="46" y="34" width="10" height="5.5" rx="2.7" fill="#070709" />
                <circle cx="27" cy="35.6" r="1.1" fill="#FFFFFF" />
                <circle cx="49" cy="35.6" r="1.1" fill="#FFFFFF" />
              </>
            ) : (
              <>
                {/* Blinking cute oval eyes */}
                <motion.ellipse
                  cx="29"
                  cy="37"
                  rx="4.2"
                  ry={activeMood === 'curious' ? 5.6 : 5}
                  fill="#070709"
                  animate={
                    reduceMotion
                      ? undefined
                      : { scaleY: [1, 1, 0.12, 1, 1] }
                  }
                  transition={{
                    duration: 4.1,
                    repeat: Infinity,
                    times: [0, 0.44, 0.47, 0.5, 1],
                  }}
                  style={{ transformOrigin: '29px 37px' }}
                />
                <motion.ellipse
                  cx="51"
                  cy="37"
                  rx="4.2"
                  ry={activeMood === 'curious' ? 5.6 : 5}
                  fill="#070709"
                  animate={
                    reduceMotion
                      ? undefined
                      : { scaleY: [1, 1, 0.12, 1, 1] }
                  }
                  transition={{
                    duration: 4.1,
                    repeat: Infinity,
                    times: [0, 0.44, 0.47, 0.5, 1],
                  }}
                  style={{ transformOrigin: '51px 37px' }}
                />
                <circle cx="30.5" cy="34.8" r="1.45" fill="#FFFFFF" />
                <circle cx="52.5" cy="34.8" r="1.45" fill="#FFFFFF" />
              </>
            )}

            {/* Mouth by mood */}
            {activeMood === 'curious' ? (
              <circle cx="40" cy="47.5" r="2.7" fill="#070709" />
            ) : activeMood === 'working' ? (
              <path
                d="M36 47 H44"
                stroke="#070709"
                strokeWidth="3"
                strokeLinecap="round"
              />
            ) : (
              <path
                d="M34.5 46 Q40 51.5 45.5 46"
                fill="none"
                stroke="#070709"
                strokeWidth="3.1"
                strokeLinecap="round"
              />
            )}
          </g>
    </svg>
  );

  return (
    <div
      ref={containerRef}
      className={`relative inline-flex flex-col items-center select-none ${className}`}
    >
      <AnimatePresence>
        {visibleMsg && (
          <motion.span
            key={`${boopCount}-${visibleMsg}`}
            initial={{ opacity: 0, y: 6, scale: 0.88 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.92 }}
            transition={{ type: 'spring', stiffness: 360, damping: 22 }}
            className={`absolute ${BUBBLE_POSITIONS[bubbleSide]} z-30 font-mono text-[11px] font-semibold text-[#060608] bg-[#DDD6FE] border border-white/60 px-2.5 py-1 rounded-md pointer-events-none whitespace-nowrap shadow-[0_10px_24px_-8px_rgba(0,0,0,0.85)]`}
          >
            {visibleMsg}
          </motion.span>
        )}
      </AnimatePresence>

      {interactive ? (
        <motion.button
          type="button"
          onClick={handleBoop}
          aria-label="Click the LGTM mascot"
          animate={idleAnimate}
          transition={idleTransition}
          whileHover={{ scale: 1.1, rotate: -4 }}
          whileTap={{ scaleX: 1.12, scaleY: 0.86, y: 3 }}
          className={`${SIZE_CLASSES[size]} cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A78BFA] rounded-xl`}
        >
          {mascotSvg}
        </motion.button>
      ) : (
        <motion.div
          animate={idleAnimate}
          transition={idleTransition}
          className={`${SIZE_CLASSES[size]} pointer-events-none rounded-xl`}
        >
          {mascotSvg}
        </motion.div>
      )}
    </div>
  );
}

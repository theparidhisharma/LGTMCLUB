import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { soundFx } from '../corporate/three/glUtils';

interface PageSticker {
  id: string;
  label: string;
  sub?: string;
  bg: string;
  text: string;
  border: string;
  shape: 'pill' | 'rect' | 'badge' | 'slant' | 'cat';
  /** Percentage/offset placement anchored to the sections container below the 3D game */
  topPct: string;
  side: 'left' | 'right';
  offsetPx: string;
  rotate: number;
}

const STICKERS: PageSticker[] = [
  {
    id: 'stk-lgtm',
    label: 'LGTM ✓',
    bg: '#160A2B',
    text: '#E9D5FF',
    border: '#F5F3FF',
    shape: 'rect',
    topPct: '2%',
    side: 'right',
    offsetPx: '2.5%',
    rotate: 9,
  },
  {
    id: 'stk-cat',
    label: 'LGTM',
    bg: '#C4B5FD',
    text: '#160A2B',
    border: '#160A2B',
    shape: 'cat',
    topPct: '16%',
    side: 'left',
    offsetPx: '1.5%',
    rotate: -10,
  },
  {
    id: 'stk-noslides',
    label: 'NO SLIDES',
    bg: '#7C3AED',
    text: '#FFFFFF',
    border: '#160A2B',
    shape: 'slant',
    topPct: '29%',
    side: 'right',
    offsetPx: '3%',
    rotate: -7,
  },
  {
    id: 'stk-zero',
    label: '0 → 1',
    bg: '#F5F3FF',
    text: '#160A2B',
    border: '#160A2B',
    shape: 'pill',
    topPct: '41%',
    side: 'left',
    offsetPx: '2%',
    rotate: 11,
  },
  {
    id: 'stk-shipped',
    label: 'SHIPPED',
    sub: 'PROD',
    bg: '#2E1065',
    text: '#E9D5FF',
    border: '#C4B5FD',
    shape: 'badge',
    topPct: '53%',
    side: 'right',
    offsetPx: '2%',
    rotate: 8,
  },
  {
    id: 'stk-bug',
    label: 'BUG FREE*',
    sub: '*ON LOCAL',
    bg: '#DDD6FE',
    text: '#160A2B',
    border: '#160A2B',
    shape: 'badge',
    topPct: '66%',
    side: 'left',
    offsetPx: '2.5%',
    rotate: -8,
  },
  {
    id: 'stk-merge',
    label: 'MERGE IT',
    bg: '#A855F7',
    text: '#FFFFFF',
    border: '#160A2B',
    shape: 'slant',
    topPct: '79%',
    side: 'right',
    offsetPx: '3%',
    rotate: -6,
  },
  {
    id: 'stk-3am',
    label: '3AM PUSH',
    bg: '#160A2B',
    text: '#C4B5FD',
    border: '#A855F7',
    shape: 'pill',
    topPct: '90%',
    side: 'left',
    offsetPx: '3%',
    rotate: 7,
  },
];

function shapeClass(shape: PageSticker['shape']): string {
  switch (shape) {
    case 'pill':
      return 'rounded-full px-5 py-2.5';
    case 'badge':
      return 'rounded-2xl px-4 py-2.5';
    case 'slant':
      return 'rounded-md px-4 py-2 -skew-x-6';
    case 'cat':
      return 'rounded-3xl px-4 py-2.5';
    default:
      return 'rounded-lg px-4 py-2.5';
  }
}

/**
 * Die-cut draggable & throwable purple stickers placed directly along the
 * Community page sections (never obstructing the 3D game canvas or clicks).
 */
export function FloatingStickers() {
  const layerRef = useRef<HTMLDivElement>(null);
  const topZRef = useRef(40);
  const [zMap, setZMap] = useState<Record<string, number>>({});

  const raise = (id: string) => {
    topZRef.current += 1;
    setZMap((prev) => ({ ...prev, [id]: topZRef.current }));
  };

  return (
    <div
      ref={layerRef}
      aria-label="Draggable community stickers"
      className="pointer-events-none hidden lg:block absolute inset-0 z-30 overflow-hidden"
    >
      {STICKERS.map((stk) => (
        <motion.div
          key={stk.id}
          drag
          dragConstraints={layerRef}
          dragMomentum
          dragElastic={0.18}
          dragTransition={{ bounceStiffness: 220, bounceDamping: 18, power: 0.45, timeConstant: 260 }}
          initial={{ rotate: stk.rotate, scale: 0.9 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, amount: 'some' }}
          whileHover={{ scale: 1.1, rotate: stk.rotate + (stk.rotate > 0 ? 4 : -4) }}
          whileDrag={{ scale: 1.18, rotate: stk.rotate + 8 }}
          transition={{ type: 'spring', stiffness: 320, damping: 18 }}
          onPointerDown={() => {
            soundFx.playTick(580 + Math.floor(Math.random() * 220));
            raise(stk.id);
          }}
          onDragEnd={() => {
            soundFx.playKeyThock(Math.floor(Math.random() * 5), false);
          }}
          style={{
            top: stk.topPct,
            ...(stk.side === 'left' ? { left: stk.offsetPx } : { right: stk.offsetPx }),
            zIndex: zMap[stk.id] ?? 30,
            backgroundColor: stk.bg,
            color: stk.text,
            borderColor: stk.border,
          }}
          className={`pointer-events-auto absolute border-[3.5px] shadow-[5px_5px_0px_#160A2B] cursor-grab active:cursor-grabbing select-none ${shapeClass(
            stk.shape
          )}`}
        >
          {stk.shape === 'cat' ? (
            <div className="flex items-center gap-2">
              <svg
                width="28"
                height="24"
                viewBox="0 0 34 30"
                fill="none"
                aria-hidden="true"
                className="shrink-0"
              >
                <path d="M5 12L9 2L14 9H20L25 2L29 12V24C29 26.2 27.2 28 25 28H9C6.8 28 5 26.2 5 24V12Z" fill="#7C3AED" />
                <rect x="8" y="13" width="18" height="11" rx="4" fill="#160A2B" />
                <circle cx="13" cy="18.5" r="2.2" fill="#E9D5FF" />
                <circle cx="21" cy="18.5" r="2.2" fill="#E9D5FF" />
              </svg>
              <span className="font-display font-extrabold text-base tracking-tight whitespace-nowrap">
                {stk.label}
              </span>
            </div>
          ) : (
            <div className="flex flex-col items-center leading-none">
              <span className="font-display font-extrabold text-sm sm:text-base tracking-tight whitespace-nowrap">
                {stk.label}
              </span>
              {stk.sub && (
                <span className="font-mono text-[9px] font-bold tracking-wider opacity-85 mt-0.5">
                  {stk.sub}
                </span>
              )}
            </div>
          )}
        </motion.div>
      ))}
    </div>
  );
}

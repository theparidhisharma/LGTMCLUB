import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Play } from 'lucide-react';
import { ALL_EVENT_FORMATS, FormatGroup, FormatItem, ReelFrame } from './corporateData';
import { SafeImage } from '../components/SafeImage';

interface OfferingsSectionProps {
  onSelectProgram: (title: string) => void;
}

type Filter = 'All' | FormatGroup;
const FILTERS: Filter[] = ['All', 'Build & Compete', 'Launch & Adopt', 'Community & Talent'];

const FRAME_DURATION_MS = 2200;

/**
 * Asymmetrical 12-column bento layout spans (zero orphan holes on every row):
 *   All (8):
 *     Row 1–2: 01 (6×2) | 02 (6×1) / 03 (3×1) + 04 (3×1)  -> 12 cols
 *     Row 3:   05 (4×1) | 06 (8×1)                       -> 12 cols
 *     Row 4:   07 (7×1) | 08 (5×1)                       -> 12 cols
 */
function getBentoSpan(index: string, filter: Filter): string {
  if (filter === 'Launch & Adopt') {
    return index === '05' ? 'lg:col-span-5 min-h-[280px]' : 'lg:col-span-7 min-h-[280px]';
  }
  if (filter === 'Community & Talent') {
    return index === '07' ? 'lg:col-span-7 min-h-[280px]' : 'lg:col-span-5 min-h-[280px]';
  }

  switch (index) {
    case '01':
      return 'sm:col-span-2 lg:col-span-6 lg:row-span-2 min-h-[340px] lg:min-h-[464px]';
    case '02':
      return 'sm:col-span-2 lg:col-span-6 min-h-[224px]';
    case '03':
      return 'sm:col-span-1 lg:col-span-3 min-h-[224px]';
    case '04':
      return 'sm:col-span-1 lg:col-span-3 min-h-[224px]';
    case '05':
      return 'sm:col-span-1 lg:col-span-4 min-h-[250px]';
    case '06':
      return 'sm:col-span-1 lg:col-span-8 min-h-[250px]';
    case '07':
      return 'sm:col-span-1 lg:col-span-7 min-h-[250px]';
    case '08':
      return 'sm:col-span-1 lg:col-span-5 min-h-[250px]';
    default:
      return 'lg:col-span-4 min-h-[240px]';
  }
}

function getPanAnimation(pan: ReelFrame['pan'], reduceMotion: boolean | null) {
  if (reduceMotion) {
    return {
      initial: { scale: 1.02, x: 0 },
      animate: { scale: 1.02, x: 0 },
    };
  }
  switch (pan) {
    case 'zoom-in':
      return {
        initial: { scale: 1.02, x: 0 },
        animate: { scale: 1.13, x: 0 },
      };
    case 'zoom-out':
      return {
        initial: { scale: 1.13, x: 0 },
        animate: { scale: 1.02, x: 0 },
      };
    case 'pan-right':
      return {
        initial: { scale: 1.12, x: '-3%' },
        animate: { scale: 1.12, x: '3%' },
      };
    case 'pan-left':
      return {
        initial: { scale: 1.12, x: '3%' },
        animate: { scale: 1.12, x: '-3%' },
      };
  }
}

interface FormatBentoCardProps {
  item: FormatItem;
  spanClass: string;
  isHovered: boolean;
  isDimmed: boolean;
  isFeatured: boolean;
  onEnter: () => void;
  onLeave: () => void;
  onSelect: () => void;
}

function FormatBentoCard({
  item,
  spanClass,
  isHovered,
  isDimmed,
  isFeatured,
  onEnter,
  onLeave,
  onSelect,
}: FormatBentoCardProps) {
  const [frameIdx, setFrameIdx] = useState(0);
  const reduceMotion = useReducedMotion();

  // Play kinetic multi-frame preview reel while hovered
  useEffect(() => {
    if (!isHovered) {
      setFrameIdx(0);
      return;
    }
    if (item.videoUrl || reduceMotion) return;

    const timer = window.setInterval(() => {
      setFrameIdx((prev) => (prev + 1) % item.reelFrames.length);
    }, FRAME_DURATION_MS);

    return () => window.clearInterval(timer);
  }, [isHovered, item.videoUrl, item.reelFrames.length, reduceMotion]);

  const activeFrame = item.reelFrames[frameIdx] ?? item.reelFrames[0];
  const pan = getPanAnimation(activeFrame.pan, reduceMotion);
  const isCompact = item.index === '03' || item.index === '04';

  return (
    <motion.button
      layout
      type="button"
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      onFocus={onEnter}
      onBlur={onLeave}
      onClick={onSelect}
      aria-label={`Preview and plan ${item.title}`}
      className={`group relative ${spanClass} h-full w-full text-left rounded-2xl overflow-hidden bg-[#0E0A17] border transition-[transform,opacity,filter,border-color] duration-300 ease-out cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4B5FD] ${
        isHovered
          ? 'z-10 border-[#A78BFA]/85 -translate-y-1 grayscale-0 opacity-100 shadow-[0_24px_52px_-20px_rgba(0,0,0,0.92)]'
          : isDimmed
          ? 'border-white/[0.06] grayscale opacity-25 scale-[0.988]'
          : 'border-white/[0.1] grayscale-0 opacity-100 hover:border-[#A78BFA]/60'
      }`}
    >
      {/* Background Media Layer: Real <video> if supplied, otherwise kinetic storyboard reel */}
      <div className="absolute inset-0 overflow-hidden bg-[#06040C]">
        {isHovered && item.videoUrl ? (
          <video
            src={item.videoUrl}
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
          />
        ) : (
          <AnimatePresence mode="sync">
            <motion.div
              key={`${item.index}-${isHovered ? frameIdx : 'still'}`}
              initial={
                isHovered
                  ? { opacity: 0.25, scale: pan.initial.scale, x: pan.initial.x }
                  : { opacity: 1, scale: 1.01, x: 0 }
              }
              animate={
                isHovered
                  ? { opacity: 1, scale: pan.animate.scale, x: pan.animate.x }
                  : { opacity: 0.36, scale: 1.01, x: 0 }
              }
              exit={{ opacity: 0 }}
              transition={{
                opacity: { duration: 0.38, ease: 'easeOut' },
                scale: { duration: FRAME_DURATION_MS / 1000 + 0.35, ease: 'linear' },
                x: { duration: FRAME_DURATION_MS / 1000 + 0.35, ease: 'linear' },
              }}
              className="absolute inset-0"
            >
              <SafeImage
                src={activeFrame.src}
                alt={activeFrame.alt}
                fallbackLabel={item.title}
                className="w-full h-full block object-cover object-center"
              />
            </motion.div>
          </AnimatePresence>
        )}

        {/* Measured Gradient Scrim for Guaranteed Contrast */}
        <div
          aria-hidden="true"
          className={`absolute inset-0 transition-opacity duration-300 ${
            isHovered
              ? 'bg-gradient-to-t from-[#05040A]/92 via-[#05040A]/38 to-[#05040A]/40'
              : 'bg-gradient-to-t from-[#090612] via-[#090612]/72 to-[#090612]/48'
          }`}
        />
      </div>

      {/* Top Reel Progress Bar (Visible only while hovering / previewing) */}
      {isHovered && !item.videoUrl && (
        <div
          aria-hidden="true"
          className="absolute top-0 inset-x-0 z-20 flex items-center gap-1.5 px-4 pt-3.5"
        >
          {item.reelFrames.map((frame, segIdx) => {
            const done = segIdx < frameIdx;
            const active = segIdx === frameIdx;
            return (
              <div
                key={frame.caption}
                className="h-[2.5px] flex-1 rounded-full bg-white/25 overflow-hidden"
              >
                {done ? (
                  <div className="h-full w-full bg-[#DDD6FE]" />
                ) : active ? (
                  <motion.div
                    key={`bar-${item.index}-${frameIdx}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: reduceMotion ? 1 : 1 }}
                    transition={{
                      duration: reduceMotion ? 0 : FRAME_DURATION_MS / 1000,
                      ease: 'linear',
                    }}
                    style={{ transformOrigin: 'left center' }}
                    className="h-full w-full bg-[#C4B5FD]"
                  />
                ) : null}
              </div>
            );
          })}
        </div>
      )}

      {/* Card Content */}
      <div className="relative z-10 h-full w-full p-5 sm:p-6 flex flex-col justify-between gap-6">
        {/* Top Metadata Row (Clean Unboxed Text) */}
        <div
          className={`flex items-start justify-between gap-3 ${
            isHovered && !item.videoUrl ? 'pt-2' : ''
          }`}
        >
          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] tabular-nums">
            <span className={isHovered ? 'text-[#DDD6FE]' : 'text-[#A78BFA]'}>
              {item.index}
            </span>
            <span className="text-white/25" aria-hidden="true">·</span>
            <span className="text-white/70">{item.group}</span>
          </div>

          <span
            className={`inline-flex items-center gap-1 font-mono text-[11px] tabular-nums shrink-0 transition-colors ${
              isHovered ? 'text-white' : 'text-white/50'
            }`}
          >
            <Play
              className={`w-3 h-3 transition-transform ${
                isHovered ? 'fill-[#C4B5FD] text-[#C4B5FD] scale-110' : 'text-[#A78BFA]'
              }`}
              aria-hidden="true"
            />
            {item.reelDuration}
          </span>
        </div>

        {/* Bottom Narrative & Active Scene Caption */}
        <div>
          <AnimatePresence mode="wait">
            {isHovered && !item.videoUrl ? (
              <motion.p
                key={`cap-${item.index}-${frameIdx}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.22 }}
                className="font-mono text-[11px] text-[#DDD6FE] mb-2 tabular-nums"
              >
                {String(frameIdx + 1).padStart(2, '0')} / {activeFrame.caption}
              </motion.p>
            ) : (
              <motion.p
                key={`meta-${item.index}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="font-mono text-[11px] text-white/50 mb-2 tabular-nums"
              >
                {item.reelMeta}
              </motion.p>
            )}
          </AnimatePresence>

          <h3
            className={`font-display font-extrabold tracking-[-0.025em] text-white leading-[1.08] ${
              isFeatured
                ? 'text-3xl sm:text-4xl'
                : isCompact
                ? 'text-xl'
                : 'text-2xl sm:text-[1.7rem]'
            }`}
          >
            {item.title}
          </h3>

          <p
            className={`text-sm leading-relaxed mt-2 transition-colors ${
              isHovered ? 'text-white/90' : 'text-white/62'
            } ${isFeatured ? 'max-w-md sm:text-base' : isCompact ? 'line-clamp-2' : 'max-w-xl'}`}
          >
            {item.line}
          </p>

          <div className="mt-4 pt-3.5 border-t border-white/[0.1] flex items-center justify-between gap-2 text-xs">
            <span
              className={`font-semibold transition-colors ${
                isHovered ? 'text-[#DDD6FE]' : 'text-white/75'
              }`}
            >
              {isHovered ? 'Plan this format' : 'Hover for reel'}
            </span>
            <ArrowUpRight
              className={`w-4 h-4 text-[#C4B5FD] transition-transform duration-200 ${
                isHovered ? 'translate-x-0.5 -translate-y-0.5' : ''
              }`}
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </motion.button>
  );
}

export function OfferingsSection({ onSelectProgram }: OfferingsSectionProps) {
  const [filter, setFilter] = useState<Filter>('All');
  const [hoveredIndex, setHoveredIndex] = useState<string | null>(null);

  const visible = useMemo(() => {
    if (filter === 'All') return ALL_EVENT_FORMATS;
    return ALL_EVENT_FORMATS.filter((item) => item.group === filter);
  }, [filter]);

  const isAnyHovered = hoveredIndex !== null;

  return (
    <section
      id="offerings"
      className="bg-[#080610] text-white border-b border-white/[0.08] py-20 lg:py-28"
    >
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <p className="font-mono text-xs text-[#A78BFA] mb-2">All 8 formats</p>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-white">
              How we run programs.
            </h2>
            <p className="text-sm text-white/55 mt-2.5">
              Hover any format to play its short preview reel while the rest fade to black &amp; white.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter program formats"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-white/[0.04] border border-white/[0.09] rounded-lg shrink-0"
          >
            {FILTERS.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setHoveredIndex(null);
                    setFilter(cat);
                  }}
                  aria-pressed={active}
                  className={`relative px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active ? 'text-white' : 'text-white/60 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="formatFilterPill"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 bg-[#7C3AED] rounded-md"
                    />
                  )}
                  <span className="relative z-10">
                    {cat === 'All' ? `All (${ALL_EVENT_FORMATS.length})` : cat}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetrical 12-Column Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 items-stretch">
          {visible.map((item) => {
            const isHovered = hoveredIndex === item.index;
            const isDimmed = isAnyHovered && !isHovered;
            const isFeatured =
              item.index === '01' && (filter === 'All' || filter === 'Build & Compete');

            return (
              <FormatBentoCard
                key={item.index}
                item={item}
                spanClass={getBentoSpan(item.index, filter)}
                isHovered={isHovered}
                isDimmed={isDimmed}
                isFeatured={isFeatured}
                onEnter={() => setHoveredIndex(item.index)}
                onLeave={() =>
                  setHoveredIndex((prev) => (prev === item.index ? null : prev))
                }
                onSelect={() => onSelectProgram(item.title)}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

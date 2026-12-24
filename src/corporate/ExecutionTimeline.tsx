import { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { PROCESS_STEPS } from './corporateData';
import { LgtmMascot, MascotMood } from './LgtmMascot';
import { ArrowDown } from 'lucide-react';

const STEP_MOODS: Record<string, MascotMood> = {
  'step-brief': 'curious',
  'step-rollout': 'working',
  'step-run': 'working',
  'step-report': 'happy',
};

/**
 * Scroll-driven sticky progression timeline for "From brief to report."
 * Desktop: locks smoothly beneath the sticky header for a ~320vh scroll runway.
 * Scrolling advances from 01. Brief → 02. Rollout → 03. Execute → 04. Report,
 * moving the mascot along the live progress rail while tilting cards in 3D depth.
 * Clicking any step smoothly scrolls directly to that stop.
 */
export function ExecutionTimeline() {
  const runwayRef = useRef<HTMLDivElement>(null);
  const mobileRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  // Track which step (0..3) matches the current scroll position
  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const idx = Math.min(
      PROCESS_STEPS.length - 1,
      Math.max(0, Math.floor(latest * PROCESS_STEPS.length)),
    );
    setActiveIdx((prev) => (prev === idx ? prev : idx));
  });

  // Mobile vertical fill line
  const { scrollYProgress: mobileProgress } = useScroll({
    target: mobileRef,
    offset: ['start 75%', 'end 65%'],
  });
  const mobileLineScale = useSpring(mobileProgress, { stiffness: 180, damping: 28 });

  // Mascot glides left → right along the horizontal progress rail as you scroll
  const mascotLeft = useTransform(smoothProgress, [0, 1], ['0%', '92%']);

  const scrollToStep = (index: number) => {
    const el = runwayRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const topAbs = window.scrollY + rect.top;
    const scrollable = el.offsetHeight - window.innerHeight;
    if (scrollable <= 0) return;
    // Aim right into the sweet spot of each step slice
    const targetPct = (index + 0.18) / PROCESS_STEPS.length;
    const targetY = topAbs + Math.min(0.99, Math.max(0, targetPct)) * scrollable;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  const current = PROCESS_STEPS[activeIdx] || PROCESS_STEPS[0];

  return (
    <section
      id="process"
      className="relative bg-[#080610] border-b border-white/[0.08]"
    >
      {/* ─── DESKTOP: Sticky Scroll Runway (Step 1 → 2 → 3 → 4) ─── */}
      <div ref={runwayRef} className="hidden lg:block relative h-[320vh]">
        <div className="sticky top-16 h-[calc(100vh-4rem)] flex items-center overflow-hidden">
          {/* Subtle drifting ambient spotlight tied to active step */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute -top-20 right-[12%] w-[520px] h-[520px] rounded-full blur-[140px] transition-colors duration-700 ${
              activeIdx === 3
                ? 'bg-sky-400/14'
                : activeIdx === 2
                ? 'bg-fuchsia-500/14'
                : activeIdx === 1
                ? 'bg-indigo-500/14'
                : 'bg-[#7C3AED]/16'
            }`}
          />

          <div className="relative z-10 w-full max-w-[1240px] mx-auto px-8 py-10 flex flex-col justify-between h-full max-h-[760px]">
            {/* Top Header Row */}
            <div className="flex items-end justify-between gap-6">
              <div>
                <p className="font-mono text-xs text-[#A78BFA] mb-2">
                  How it works · Step {current.number} of 0{PROCESS_STEPS.length}
                </p>
                <h2 className="font-display text-5xl font-extrabold tracking-[-0.03em] text-white leading-[1.04]">
                  From brief to report.
                </h2>
              </div>

              <div className="flex items-center gap-2 text-xs font-mono text-white/50">
                <ArrowDown className="w-3.5 h-3.5 text-[#A78BFA]" aria-hidden="true" />
                <span>
                  {activeIdx < PROCESS_STEPS.length - 1
                    ? 'Scroll to advance'
                    : 'Sprint complete'}
                </span>
              </div>
            </div>

            {/* Interactive Horizontal Step Rail with Live Scroll Progress + Riding Mascot */}
            <div className="relative pt-10 pb-2">
              {/* Mascot sliding smoothly along the track with scroll */}
              <motion.div
                style={{ left: mascotLeft }}
                className="pointer-events-none absolute top-0 z-20 -translate-x-1/4"
              >
                <LgtmMascot
                  size="sm"
                  mood={STEP_MOODS[current.id] ?? 'working'}
                  interactive={false}
                  still
                />
              </motion.div>

              {/* Base rail + spring-filled progress bar */}
              <div className="relative h-[3px] w-full bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  style={{ scaleX: smoothProgress, transformOrigin: 'left center' }}
                  className="h-full w-full bg-gradient-to-r from-[#7C3AED] via-[#C4B5FD] to-sky-300 rounded-full"
                />
              </div>

              {/* 4 Step Stops (clickable to jump) */}
              <div
                role="tablist"
                aria-label="Execution workflow steps"
                className="grid grid-cols-4 gap-4 mt-4"
              >
                {PROCESS_STEPS.map((step, idx) => {
                  const isActive = idx === activeIdx;
                  const isPast = idx < activeIdx;
                  return (
                    <button
                      key={step.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => scrollToStep(idx)}
                      className={`group text-left py-2 px-1 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A78BFA] rounded ${
                        isActive
                          ? 'opacity-100'
                          : isPast
                          ? 'opacity-70 hover:opacity-100'
                          : 'opacity-40 hover:opacity-80'
                      }`}
                    >
                      <div className="flex items-center gap-2 font-mono text-[11px] tabular-nums">
                        <span
                          className={`inline-block w-2 h-2 rounded-full transition-colors ${
                            isActive
                              ? 'bg-[#C4B5FD]'
                              : isPast
                              ? 'bg-[#7C3AED]'
                              : 'bg-white/25'
                          }`}
                        />
                        <span className={isActive ? 'text-[#DDD6FE]' : 'text-[#A78BFA]'}>
                          {step.number} · {step.time}
                        </span>
                      </div>
                      <p className="font-display text-2xl font-bold tracking-[-0.02em] text-white mt-1">
                        {step.title}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3D Stacked Active Step Stage */}
            <div className="relative flex-1 min-h-[300px] mt-4 grid grid-cols-12 gap-8 items-center">
              {/* Left Narrative Column */}
              <div className="col-span-5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -24 }}
                    transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <p className="font-mono text-xs text-[#C4B5FD] tabular-nums mb-2">
                      {current.time}
                    </p>
                    <h3 className="font-display text-5xl font-extrabold tracking-[-0.03em] text-white leading-[1.03]">
                      {current.number}. {current.title}
                    </h3>
                    <p className="text-base text-white/70 leading-relaxed mt-4 max-w-md">
                      {current.summary}
                    </p>

                    <div className="mt-7 flex items-center gap-3">
                      {activeIdx > 0 && (
                        <button
                          type="button"
                          onClick={() => scrollToStep(activeIdx - 1)}
                          className="px-3.5 py-2 text-xs font-medium text-white/70 hover:text-white border border-white/15 hover:border-white/35 rounded-md transition-colors cursor-pointer"
                        >
                          ← Previous
                        </button>
                      )}
                      {activeIdx < PROCESS_STEPS.length - 1 && (
                        <button
                          type="button"
                          onClick={() => scrollToStep(activeIdx + 1)}
                          className="px-4 py-2 text-xs font-semibold text-white bg-[#7C3AED] hover:bg-[#6D28D9] rounded-md transition-colors cursor-pointer"
                        >
                          Next: {PROCESS_STEPS[activeIdx + 1].title} →
                        </button>
                      )}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Right Single Crisp Active Deliverable Card (zero overlap / bleed-through) */}
              <div className="col-span-7 relative flex items-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id}
                    initial={{ opacity: 0, y: 26, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -26, scale: 0.98 }}
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full rounded-2xl border border-[#A78BFA]/45 bg-[#100B1C] p-8 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.92)]"
                  >
                    <div className="flex items-center justify-between gap-4 pb-5 border-b border-white/10">
                      <div>
                        <p className="font-mono text-xs text-[#C4B5FD] tabular-nums">
                          Deliverables · Step {current.number}
                        </p>
                        <p className="font-display text-2xl font-bold text-white mt-0.5">
                          {current.title} outputs
                        </p>
                      </div>
                      <span className="font-mono text-xs text-white/55 tabular-nums">
                        {current.time}
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-4 mt-6">
                      {current.outputs.map((out, i) => (
                        <div
                          key={out}
                          className="rounded-xl border border-white/[0.1] bg-[#080510] p-4"
                        >
                          <span className="font-mono text-[11px] text-[#A78BFA] tabular-nums">
                            0{i + 1}
                          </span>
                          <p className="text-sm font-semibold text-white mt-2 leading-snug">
                            {out}
                          </p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ─── MOBILE / TABLET: Scroll-Linked Vertical Progression ─── */}
      <div ref={mobileRef} className="lg:hidden py-16 px-5 sm:px-8 max-w-2xl mx-auto">
        <p className="font-mono text-xs text-[#A78BFA] mb-2">How it works</p>
        <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-white mb-10">
          From brief to report.
        </h2>

        <div className="relative pl-8">
          {/* Background vertical line */}
          <div
            aria-hidden="true"
            className="absolute left-[11px] top-2 bottom-2 w-[2px] bg-white/10 rounded-full"
          />
          {/* Scroll-filled purple line */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: mobileLineScale, transformOrigin: 'top center' }}
            className="absolute left-[11px] top-2 bottom-2 w-[2px] bg-gradient-to-b from-[#7C3AED] via-[#C4B5FD] to-sky-300 rounded-full"
          />

          <div className="space-y-8">
            {PROCESS_STEPS.map((step, idx) => (
              <motion.article
                key={step.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="relative"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-8 top-1.5 w-6 h-6 rounded-full bg-[#130E20] border border-[#A78BFA] flex items-center justify-center font-mono text-[10px] font-semibold text-[#DDD6FE] tabular-nums"
                >
                  {idx + 1}
                </span>

                <div className="rounded-2xl border border-white/[0.1] bg-[#0D0916] p-5">
                  <p className="font-mono text-[11px] text-[#A78BFA] tabular-nums">
                    {step.number} · {step.time}
                  </p>
                  <h3 className="font-display text-2xl font-bold text-white mt-1">
                    {step.title}
                  </h3>
                  <p className="text-sm text-white/65 leading-relaxed mt-2">
                    {step.summary}
                  </p>
                  <ul className="mt-4 pt-4 border-t border-white/[0.08] space-y-2 text-xs text-white/80">
                    {step.outputs.map((out, i) => (
                      <li key={out} className="flex items-center gap-2">
                        <span className="font-mono text-[#A78BFA] tabular-nums">0{i + 1}</span>
                        <span>{out}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

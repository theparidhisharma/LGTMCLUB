import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { CheckCheck, Dices } from 'lucide-react';
import {
  BuildProject,
  IDEA_FORMATS,
  IDEA_TWISTS,
  IDEA_VERDICTS,
} from '../data/communityData';

interface IdeaLabSectionProps {
  onAddIdeaToWall: (project: BuildProject) => void;
}

function pickRandom(list: string[], exclude?: string): string {
  const pool = exclude ? list.filter((i) => i !== exclude) : list;
  return pool[Math.floor(Math.random() * pool.length)];
}

export function IdeaLabSection({ onAddIdeaToWall }: IdeaLabSectionProps) {
  const [format, setFormat] = useState(IDEA_FORMATS[0]);
  const [twist, setTwist] = useState(IDEA_TWISTS[0]);
  const [verdict, setVerdict] = useState(IDEA_VERDICTS[0]);
  const [spinCount, setSpinCount] = useState(0);
  const [lockedIn, setLockedIn] = useState(false);

  const handleSpin = () => {
    setFormat((prev) => pickRandom(IDEA_FORMATS, prev));
    setTwist((prev) => pickRandom(IDEA_TWISTS, prev));
    setVerdict((prev) => pickRandom(IDEA_VERDICTS, prev));
    setSpinCount((c) => c + 1);
    setLockedIn(false);
  };

  const handleLockIn = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    confetti({
      particleCount: 65,
      spread: 85,
      origin: {
        x: (rect.left + rect.width / 2) / window.innerWidth,
        y: (rect.top + rect.height / 2) / window.innerHeight,
      },
      colors: ['#111111', '#FFE033', '#7C3AED', '#FF3B30', '#FF4FD8'],
    });

    onAddIdeaToWall({
      id: `lgtm-idea-${Date.now()}`,
      title: `${format} ${twist}`,
      maker: 'LGTM PR Lab',
      city: 'New Delhi',
      tag: 'PR Roulette Dare',
      frameBg: '#FFE033',
      summary: `Spun live inside the LGTM PR Lab. Reviewer verdict: ${verdict}.`,
      story: 'Open the repo, ship a scrappy demo before Sunday, and collect your stickers.',
      stack: [format, verdict, 'LGTM Approved'],
      baseHype: 1,
      isIdeaCard: true,
    });
    setLockedIn(true);
  };

  return (
    <section
      id="hack-lab"
      className="bg-[#C4FF3E] bg-dots-ink border-b-[3px] border-[#111111] py-20 lg:py-24"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold text-[#111111] mb-3">
              LGTM PR LAB · HACKATHON ROULETTE
            </p>
            <h2 className="font-display text-[clamp(2.3rem,5vw,4rem)] font-extrabold tracking-[-0.03em] leading-[0.98] text-[#111111]">
              Need a buildathon pitch? Spin the PR roulette.
            </h2>
          </div>
          <p className="font-mono text-xs font-semibold text-[#111111] tabular-nums">
            SPINS: {spinCount}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            { label: '01 / BUILD', value: format, bg: '#FFFBF0' },
            { label: '02 / TWIST', value: twist, bg: '#FFE033' },
            { label: '03 / PR REVIEW VERDICT', value: verdict, bg: '#FF4FD8' },
          ].map((reel, idx) => (
            <div
              key={reel.label}
              style={{ backgroundColor: reel.bg }}
              className="border-[3.5px] border-[#111111] shadow-hard p-6 min-h-[168px] flex flex-col justify-between overflow-hidden"
            >
              <span className="font-mono text-xs font-semibold text-[#111111]">
                {reel.label}
              </span>
              <AnimatePresence mode="wait">
                <motion.p
                  key={`${reel.label}-${reel.value}-${spinCount}`}
                  initial={{ y: 28, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -28, opacity: 0 }}
                  transition={{
                    type: 'spring',
                    stiffness: 340,
                    damping: 22,
                    delay: idx * 0.05,
                  }}
                  className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111111] leading-[1.08] mt-4"
                >
                  {reel.value}
                </motion.p>
              </AnimatePresence>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-4 mt-8">
          <button
            type="button"
            onClick={handleSpin}
            className="press-btn inline-flex items-center gap-2.5 px-7 py-4 text-base font-extrabold text-white bg-[#111111] border-[3px] border-[#111111] shadow-hard cursor-pointer"
          >
            <Dices className="w-5 h-5" aria-hidden="true" />
            Spin PR Roulette
          </button>

          <button
            type="button"
            onClick={handleLockIn}
            disabled={lockedIn}
            className={`press-btn inline-flex items-center gap-2 px-6 py-4 text-base font-extrabold border-[3px] border-[#111111] shadow-hard cursor-pointer ${
              lockedIn
                ? 'bg-[#FFFBF0] text-[#111111] opacity-85 cursor-default'
                : 'bg-[#FF3B30] text-white'
            }`}
          >
            <CheckCheck className="w-5 h-5" aria-hidden="true" />
            {lockedIn ? 'Stamped & Posted to Wall!' : 'Stamp LGTM & Post to Wall'}
          </button>
        </div>
      </div>
    </section>
  );
}

import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Flame, Plus, Sparkles } from 'lucide-react';
import { BuildProject, SUBMIT_BUILD_URL } from '../data/communityData';
import { SafeImage } from './SafeImage';
import { soundFx } from '../corporate/three/glUtils';

interface BuildsSectionProps {
  builds: BuildProject[];
  hypedIds: string[];
  onToggleHype: (buildId: string) => void;
  onSelectBuild: (build: BuildProject) => void;
}

const BUILD_PURPLE_FRAMES = [
  { bg: '#2E1065', dark: true },
  { bg: '#C4B5FD', dark: false },
  { bg: '#7C3AED', dark: true },
  { bg: '#E9D5FF', dark: false },
];

export function BuildsSection({
  builds,
  hypedIds,
  onToggleHype,
  onSelectBuild,
}: BuildsSectionProps) {
  const handleHypeClick = (e: React.MouseEvent<HTMLButtonElement>, id: string) => {
    e.stopPropagation();
    if (!hypedIds.includes(id)) {
      soundFx.playKeyThock(3, true);
      const rect = e.currentTarget.getBoundingClientRect();
      confetti({
        particleCount: 28,
        spread: 56,
        origin: {
          x: (rect.left + rect.width / 2) / window.innerWidth,
          y: (rect.top + rect.height / 2) / window.innerHeight,
        },
        colors: ['#7C3AED', '#A855F7', '#C4B5FD', '#FFFFFF'],
      });
    } else {
      soundFx.playTick(480);
    }
    onToggleHype(id);
  };

  return (
    <section
      id="builds"
      className="bg-[#F5F3FF] bg-graph-purple border-b-[3px] border-[#160A2B] py-20 lg:py-24"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <h2 className="font-display text-[clamp(2.3rem,5vw,4rem)] font-extrabold tracking-[-0.03em] leading-[0.98] text-[#160A2B]">
              Wild builds that passed review.
            </h2>
          </div>

          <a
            href={SUBMIT_BUILD_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => soundFx.playKeyThock(2, true)}
            className="press-btn inline-flex items-center gap-2 px-5 py-3 text-sm font-extrabold text-white bg-[#7C3AED] border-[3px] border-[#160A2B] shadow-hard-plum whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            Submit Your Build
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {builds.map((item, idx) => {
            const hyped = hypedIds.includes(item.id);
            const hypeCount = item.baseHype + (hyped ? 1 : 0);
            const frame = BUILD_PURPLE_FRAMES[idx % BUILD_PURPLE_FRAMES.length];
            const textColor = frame.dark ? 'text-[#F5F3FF]' : 'text-[#160A2B]';
            const metaColor = frame.dark ? 'text-[#E9D5FF]/85' : 'text-[#160A2B]/80';
            const dividerColor = frame.dark ? 'border-[#C4B5FD]/35' : 'border-[#160A2B]/25';

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: (idx % 2) * 0.08 }}
                whileHover={{ y: -5, rotate: idx % 2 === 0 ? -0.7 : 0.7 }}
                onClick={() => {
                  soundFx.playKeyThock(1, false);
                  onSelectBuild(item);
                }}
                style={{ backgroundColor: frame.bg }}
                className="border-[3.5px] border-[#160A2B] shadow-hard-plum-lg p-5 sm:p-6 flex flex-col justify-between gap-5 cursor-pointer"
              >
                <div>
                  {item.image ? (
                    <div className="border-[3px] border-[#160A2B] bg-[#160A2B] overflow-hidden aspect-[4/3] mb-5">
                      <SafeImage
                        src={item.image}
                        alt={item.imageAlt || item.title}
                        fallbackLabel={item.title}
                        className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                      />
                    </div>
                  ) : (
                    <div className="border-[3px] border-[#160A2B] bg-[#F5F3FF] p-6 mb-5 flex items-center justify-between gap-4">
                      <span className="font-mono text-xs font-semibold text-[#160A2B]">
                        {item.isIdeaCard ? 'PR ROULETTE · OPEN DARE' : 'MEMBER SUBMISSION'}
                      </span>
                      <Sparkles className="w-5 h-5 text-[#7C3AED] shrink-0" aria-hidden="true" />
                    </div>
                  )}

                  <p className={`font-mono text-xs font-semibold ${metaColor}`}>
                    {item.tag} · {item.city} · by {item.maker}
                  </p>

                  <h3 className={`font-display text-2xl sm:text-3xl font-extrabold tracking-tight leading-[1.08] mt-2 ${textColor}`}>
                    {item.title}
                  </h3>

                  <p className={`text-sm sm:text-base font-medium leading-relaxed mt-3 ${metaColor}`}>
                    {item.summary}
                  </p>
                </div>

                <div className={`pt-4 border-t-2 flex items-center justify-between gap-4 ${dividerColor}`}>
                  <span className={`font-mono text-xs font-semibold underline underline-offset-4 ${textColor}`}>
                    Read build story →
                  </span>

                  <button
                    type="button"
                    onClick={(e) => handleHypeClick(e, item.id)}
                    aria-pressed={hyped}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-extrabold border-[2.5px] border-[#160A2B] shadow-hard-plum-sm cursor-pointer tabular-nums transition-transform active:scale-95 ${
                      hyped
                        ? 'bg-[#160A2B] text-[#E9D5FF]'
                        : 'bg-[#F5F3FF] text-[#160A2B] hover:bg-[#5B21B6] hover:text-white'
                    }`}
                  >
                    <Flame className={`w-3.5 h-3.5 ${hyped ? 'fill-current' : ''}`} aria-hidden="true" />
                    LGTM ({hypeCount})
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

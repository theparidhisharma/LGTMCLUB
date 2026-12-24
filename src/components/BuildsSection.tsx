import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Flame, Plus, Sparkles } from 'lucide-react';
import { BuildProject } from '../data/communityData';
import { SafeImage } from './SafeImage';

interface BuildsSectionProps {
  builds: BuildProject[];
  hypedIds: string[];
  onToggleHype: (buildId: string) => void;
  onSelectBuild: (build: BuildProject) => void;
  onOpenSubmit: () => void;
}

export function BuildsSection({
  builds,
  hypedIds,
  onToggleHype,
  onSelectBuild,
  onOpenSubmit,
}: BuildsSectionProps) {
  const handleHypeClick = (e: React.MouseEvent<HTMLButtonElement>, id: string) => {
    e.stopPropagation();
    if (!hypedIds.includes(id)) {
      const rect = e.currentTarget.getBoundingClientRect();
      confetti({
        particleCount: 24,
        spread: 50,
        origin: {
          x: (rect.left + rect.width / 2) / window.innerWidth,
          y: (rect.top + rect.height / 2) / window.innerHeight,
        },
        colors: ['#FF3B30', '#FFE033', '#FF4FD8'],
      });
    }
    onToggleHype(id);
  };

  return (
    <section
      id="builds"
      className="bg-[#FFFBF0] bg-graph-paper border-b-[3px] border-[#111111] py-20 lg:py-24"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <p className="font-mono text-xs font-semibold text-[#FF3B30] mb-3">
              SHIPPED BY DELHI NCR BUILDERS
            </p>
            <h2 className="font-display text-[clamp(2.3rem,5vw,4rem)] font-extrabold tracking-[-0.03em] leading-[0.98] text-[#111111]">
              Wild builds that passed review.
            </h2>
          </div>

          <button
            type="button"
            onClick={onOpenSubmit}
            className="press-btn inline-flex items-center gap-2 px-5 py-3 text-sm font-extrabold text-[#111111] bg-[#FFE033] border-[3px] border-[#111111] shadow-hard whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            Submit Your Build
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {builds.map((item, idx) => {
            const hyped = hypedIds.includes(item.id);
            const hypeCount = item.baseHype + (hyped ? 1 : 0);
            const isLightFrame =
              item.frameBg === '#FFE033' ||
              item.frameBg === '#C4FF3E' ||
              item.frameBg === '#FF4FD8';
            const textColor = isLightFrame ? 'text-[#111111]' : 'text-[#FFFBF0]';
            const metaColor = isLightFrame ? 'text-[#111111]/80' : 'text-[#FFFBF0]/85';

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: (idx % 2) * 0.08 }}
                whileHover={{ y: -5, rotate: idx % 2 === 0 ? -0.7 : 0.7 }}
                onClick={() => onSelectBuild(item)}
                style={{ backgroundColor: item.frameBg }}
                className="border-[3.5px] border-[#111111] shadow-hard-lg p-5 sm:p-6 flex flex-col justify-between gap-5 cursor-pointer"
              >
                <div>
                  {item.image ? (
                    <div className="border-[3px] border-[#111111] bg-[#111111] overflow-hidden aspect-[4/3] mb-5">
                      <SafeImage
                        src={item.image}
                        alt={item.imageAlt || item.title}
                        fallbackLabel={item.title}
                        className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                      />
                    </div>
                  ) : (
                    <div className="border-[3px] border-[#111111] bg-[#FFFBF0] p-6 mb-5 flex items-center justify-between gap-4">
                      <span className="font-mono text-xs font-semibold text-[#111111]">
                        {item.isIdeaCard ? 'PR ROULETTE · OPEN DARE' : 'MEMBER SUBMISSION'}
                      </span>
                      <Sparkles className="w-5 h-5 text-[#FF3B30] shrink-0" aria-hidden="true" />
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

                <div className="pt-4 border-t-2 border-[#111111]/25 flex items-center justify-between gap-4">
                  <span className={`font-mono text-xs font-semibold underline underline-offset-4 ${textColor}`}>
                    Read build story →
                  </span>

                  <button
                    type="button"
                    onClick={(e) => handleHypeClick(e, item.id)}
                    aria-pressed={hyped}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-extrabold border-[2.5px] border-[#111111] shadow-hard-sm cursor-pointer tabular-nums transition-transform active:scale-95 ${
                      hyped
                        ? 'bg-[#FF3B30] text-white'
                        : 'bg-[#FFFBF0] text-[#111111] hover:bg-[#111111] hover:text-[#FFE033]'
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

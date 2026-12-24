import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Check, Ticket } from 'lucide-react';
import { ClubEvent, EventKind, IMAGES } from '../data/communityData';
import { SafeImage } from './SafeImage';

interface EventsSectionProps {
  events: ClubEvent[];
  claimedIds: string[];
  onToggleClaim: (eventId: string) => void;
  onInspectEvent: (event: ClubEvent) => void;
}

type FilterOption = 'All' | EventKind | 'Claimed';
const FILTERS: FilterOption[] = ['All', 'Hackathon', 'Buildathon', 'AI Challenge', 'CTF', 'Workshop', 'Meetup', 'Claimed'];

export function EventsSection({
  events,
  claimedIds,
  onToggleClaim,
  onInspectEvent,
}: EventsSectionProps) {
  const [filter, setFilter] = useState<FilterOption>('All');

  const visibleEvents = useMemo(() => {
    return events.filter((ev) => {
      if (filter === 'All') return true;
      if (filter === 'Claimed') return claimedIds.includes(ev.id);
      return ev.kind === filter;
    });
  }, [events, filter, claimedIds]);

  const handleQuickClaim = (e: React.MouseEvent<HTMLButtonElement>, ev: ClubEvent) => {
    e.stopPropagation();
    const already = claimedIds.includes(ev.id);
    if (!already) {
      const rect = e.currentTarget.getBoundingClientRect();
      confetti({
        particleCount: 42,
        spread: 62,
        origin: {
          x: (rect.left + rect.width / 2) / window.innerWidth,
          y: (rect.top + rect.height / 2) / window.innerHeight,
        },
        colors: ['#FFE033', '#C4FF3E', '#FF4FD8', '#FFFBF0'],
      });
    }
    onToggleClaim(ev.id);
  };

  return (
    <section
      id="programs"
      className="bg-[#7C3AED] bg-dots-dark border-b-[3px] border-[#111111] py-20 lg:py-24"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-12">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs font-semibold text-[#FFE033] mb-3">
              HACKATHONS · AI CHALLENGES · CTFs · API SPRINTS
            </p>
            <h2 className="font-display text-[clamp(2.4rem,5vw,4.1rem)] font-extrabold tracking-[-0.03em] leading-[0.98] text-[#FFFBF0]">
              From college auditoriums to real founder demos.
            </h2>
            <p className="text-base sm:text-lg text-[#FFFBF0]/90 font-medium leading-relaxed mt-5 max-w-xl">
              We run end-to-end technical programs across Delhi NCR — putting real APIs, SDKs, AI tools, and security challenges straight into the hands of student builders.
            </p>

            <div className="flex flex-wrap items-center gap-2.5 mt-7" role="group" aria-label="Filter programs">
              {FILTERS.map((opt) => {
                const active = filter === opt;
                const label = opt === 'Claimed' ? `My Tickets (${claimedIds.length})` : opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setFilter(opt)}
                    aria-pressed={active}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-bold border-[2.5px] border-[#111111] transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#FFE033] text-[#111111] shadow-hard-sm -translate-y-0.5'
                        : 'bg-[#FFFBF0] text-[#111111] hover:bg-[#C4FF3E]'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5">
            <motion.div
              whileHover={{ rotate: 0, scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              className="-rotate-2 border-[4px] border-[#111111] bg-[#FFFBF0] p-2.5 shadow-hard-lg"
            >
              <div className="overflow-hidden border-[3px] border-[#111111] aspect-[4/3]">
                <SafeImage
                  src={IMAGES.demoNight}
                  alt="Indian college students smiling and clapping around a glowing LED matrix prototype during demo night."
                  fallbackLabel="LGTM Club Demo Night"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="font-mono text-xs font-semibold text-[#111111] pt-2.5">
                DELHI NCR · PACKED DEMO NIGHT
              </p>
            </motion.div>
          </div>
        </div>

        {visibleEvents.length === 0 ? (
          <div className="bg-[#FFFBF0] border-[3px] border-[#111111] shadow-hard p-10 text-center">
            <p className="font-display text-2xl font-extrabold text-[#111111]">
              No tickets claimed yet!
            </p>
            <p className="text-sm font-medium text-[#111111]/80 mt-2">
              Jump back to all programs and grab a spot before seats fill up.
            </p>
            <button
              type="button"
              onClick={() => setFilter('All')}
              className="mt-5 px-5 py-2.5 text-sm font-bold text-white bg-[#FF3B30] border-[3px] border-[#111111] shadow-hard-sm cursor-pointer"
            >
              Show All Programs
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {visibleEvents.map((ev, index) => {
              const claimed = claimedIds.includes(ev.id);
              const taken = ev.baseTaken + (claimed ? 1 : 0);
              const left = Math.max(0, ev.capacity - taken);
              return (
                <motion.article
                  key={ev.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: index * 0.06 }}
                  whileHover={{ y: -4, rotate: index % 2 === 0 ? -0.6 : 0.6 }}
                  onClick={() => onInspectEvent(ev)}
                  style={{ backgroundColor: ev.accent }}
                  className="border-[3.5px] border-[#111111] shadow-hard-lg p-6 sm:p-7 flex flex-col justify-between gap-6 cursor-pointer"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 font-mono text-xs font-semibold text-[#111111] pb-4 border-b-2 border-dashed border-[#111111]/45">
                      <span>{ev.dateShort} · {ev.time}</span>
                      <span>{ev.city} · {ev.kind}</span>
                    </div>

                    <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111111] leading-[1.08] mt-5">
                      {ev.title}
                    </h3>

                    <p className="text-sm sm:text-base font-medium text-[#111111]/85 leading-relaxed mt-3">
                      {ev.blurb}
                    </p>
                  </div>

                  <div className="pt-4 border-t-2 border-dashed border-[#111111]/45 flex flex-wrap items-center justify-between gap-4">
                    <div className="font-mono text-xs font-semibold text-[#111111] tabular-nums">
                      {left === 0 ? 'WAITLIST OPEN' : `${left} SPOTS LEFT`}
                    </div>

                    <button
                      type="button"
                      onClick={(e) => handleQuickClaim(e, ev)}
                      className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-extrabold border-[2.5px] border-[#111111] shadow-hard-sm transition-transform active:translate-y-0.5 cursor-pointer whitespace-nowrap shrink-0 ${
                        claimed
                          ? 'bg-[#111111] text-[#C4FF3E]'
                          : 'bg-[#FFFBF0] text-[#111111] hover:bg-[#FF3B30] hover:text-white'
                      }`}
                    >
                      {claimed ? (
                        <>
                          <Check className="w-4 h-4" aria-hidden="true" />
                          Ticket Claimed
                        </>
                      ) : (
                        <>
                          <Ticket className="w-4 h-4" aria-hidden="true" />
                          Claim Spot
                        </>
                      )}
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

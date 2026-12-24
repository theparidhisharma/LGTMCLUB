import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Ticket } from 'lucide-react';
import { ClubEvent, EventKind, IMAGES } from '../data/communityData';
import { SafeImage } from './SafeImage';

interface EventsSectionProps {
  events: ClubEvent[];
  // Kept optional for compatibility with the existing CommunityPage call site.
  claimedIds?: string[];
  onToggleClaim?: (eventId: string) => void;
  onInspectEvent: (event: ClubEvent) => void;
}

type FilterOption = 'All' | EventKind;
const FILTERS: FilterOption[] = ['All', 'Hackathon', 'Buildathon', 'AI Challenge', 'CTF', 'Workshop', 'Meetup'];

const PURPLE_CARD_STYLES = [
  { bg: '#F5F3FF', dark: false },
  { bg: '#C4B5FD', dark: false },
  { bg: '#E9D5FF', dark: false },
  { bg: '#2E1065', dark: true },
];

export function EventsSection({ events, onInspectEvent }: EventsSectionProps) {
  const [filter, setFilter] = useState<FilterOption>('All');

  const visibleEvents = useMemo(
    () => filter === 'All' ? events : events.filter((event) => event.kind === filter),
    [events, filter],
  );

  return (
    <section
      id="programs"
      className="bg-[#7C3AED] bg-dots-dark border-y-[3px] border-[#160A2B] py-20 lg:py-24"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-12">
          <div className="lg:col-span-7">
            <h2 className="font-display text-[clamp(2.4rem,5vw,4.1rem)] font-extrabold tracking-[-0.03em] leading-[0.98] text-[#F5F3FF]">
              From college auditoriums to real founder demos.
            </h2>
            <p className="text-base sm:text-lg text-[#F5F3FF]/90 font-medium leading-relaxed mt-5 max-w-xl">
              Meet the LGTM community through build sprints and in-person gatherings. Bring a project, meet other builders, and find your next reason to ship.
            </p>

            <div className="flex flex-wrap items-center gap-2.5 mt-7" role="group" aria-label="Filter programs">
              {FILTERS.map((option) => {
                const active = filter === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setFilter(option)}
                    aria-pressed={active}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-bold border-[2.5px] border-[#160A2B] transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#160A2B] text-[#E9D5FF] shadow-hard-purple -translate-y-0.5'
                        : 'bg-[#F5F3FF] text-[#160A2B] hover:bg-[#DDD6FE]'
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5">
            <motion.div
              whileHover={{ rotate: 0, scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              className="-rotate-2 border-[4px] border-[#160A2B] bg-[#F5F3FF] p-2.5 shadow-hard-plum-lg"
            >
              <div className="overflow-hidden border-[3px] border-[#160A2B] aspect-[4/3]">
                <SafeImage
                  src={IMAGES.demoNight}
                  alt="LGTM community members at a demo night."
                  fallbackLabel="LGTM Community"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="font-mono text-xs font-semibold text-[#160A2B] pt-2.5">
                LGTM Community
              </p>
            </motion.div>
          </div>
        </div>

        {visibleEvents.length === 0 ? (
          <div className="bg-[#F5F3FF] border-[3px] border-[#160A2B] shadow-hard-plum p-10 text-center">
            <p className="font-display text-2xl font-extrabold text-[#160A2B]">No events in this filter yet.</p>
            <p className="text-sm font-medium text-[#160A2B]/80 mt-2">Check back for the next LGTM community gathering.</p>
            <button
              type="button"
              onClick={() => setFilter('All')}
              className="mt-5 px-5 py-2.5 text-sm font-bold text-white bg-[#5B21B6] border-[3px] border-[#160A2B] shadow-hard-plum-sm cursor-pointer hover:bg-[#160A2B]"
            >
              Show All Events
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {visibleEvents.map((event, index) => {
              const style = PURPLE_CARD_STYLES[index % PURPLE_CARD_STYLES.length];
              const textInk = style.dark ? 'text-[#F5F3FF]' : 'text-[#160A2B]';
              const subInk = style.dark ? 'text-[#E9D5FF]/85' : 'text-[#160A2B]/80';
              const dashBorder = style.dark ? 'border-[#C4B5FD]/40' : 'border-[#160A2B]/40';

              return (
                <motion.article
                  key={event.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: index * 0.06 }}
                  whileHover={{ y: -4, rotate: index % 2 === 0 ? -0.6 : 0.6 }}
                  onClick={() => onInspectEvent(event)}
                  style={{ backgroundColor: style.bg }}
                  className="border-[3.5px] border-[#160A2B] shadow-hard-plum-lg p-6 sm:p-7 flex flex-col justify-between gap-6 cursor-pointer"
                >
                  <div>
                    <div className={`flex items-center justify-between gap-3 font-mono text-xs font-semibold pb-4 border-b-2 border-dashed ${textInk} ${dashBorder}`}>
                      <span>{event.dateShort} · {event.time}</span>
                      <span>{event.kind}</span>
                    </div>
                    <h3 className={`font-display text-2xl sm:text-3xl font-extrabold tracking-tight leading-[1.08] mt-5 ${textInk}`}>
                      {event.title}
                    </h3>
                    <p className={`text-sm sm:text-base font-medium leading-relaxed mt-3 ${subInk}`}>
                      {event.blurb}
                    </p>
                  </div>

                  <div className={`pt-4 border-t-2 border-dashed flex flex-wrap items-center justify-between gap-4 ${dashBorder}`}>
                    <div className={`font-mono text-xs font-semibold ${textInk}`}>
                      {event.spot} · {event.city}
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onInspectEvent(event);
                      }}
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-extrabold border-[2.5px] border-[#160A2B] shadow-hard-plum-sm transition-transform active:translate-y-0.5 cursor-pointer whitespace-nowrap shrink-0 bg-[#7C3AED] text-white hover:bg-[#5B21B6]"
                    >
                      <Ticket className="w-4 h-4" aria-hidden="true" />
                      View event
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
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

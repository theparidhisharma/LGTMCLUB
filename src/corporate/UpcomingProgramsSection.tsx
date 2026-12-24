import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  ArrowUpRight,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  X,
} from 'lucide-react';
import { ClubEvent, EventKind } from '../data/communityData';

interface UpcomingProgramsSectionProps {
  events: ClubEvent[];
  claimedIds: string[];
  onToggleClaim: (id: string) => void;
  onInspectEvent: (event: ClubEvent) => void;
}

type FilterOption = 'All' | EventKind;
const FILTERS: FilterOption[] = [
  'All',
  'Hackathon',
  'Buildathon',
  'AI Challenge',
  'CTF',
  'Workshop',
  'Meetup',
];

/**
 * Clean horizontal roadmap styled like a crisp metro/editorial line.
 * - Sleek dashed purple track with numbered station stops beneath each card.
 * - Hovering any card spotlights it in full color, smoothly reveals extra details
 *   (blurb, venue, time, seats, Luma button), and turns all other stops black & white.
 * - Clicking opens the full event catalogue modal with designated Luma registration link.
 */
export function UpcomingProgramsSection({
  events,
  claimedIds,
  onToggleClaim,
}: UpcomingProgramsSectionProps) {
  const [filter, setFilter] = useState<FilterOption>('All');
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedEvent, setSelectedEvent] = useState<ClubEvent | null>(null);
  const [scrollPct, setScrollPct] = useState(0);
  const scrollerRef = useRef<HTMLDivElement>(null);

  const visible = useMemo(() => {
    if (filter === 'All') return events;
    return events.filter((ev) => ev.kind === filter);
  }, [events, filter]);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const update = () => {
      const max = el.scrollWidth - el.clientWidth;
      setScrollPct(max > 4 ? Math.min(1, Math.max(0, el.scrollLeft / max)) : 0);
    };
    update();
    el.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      el.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [visible.length]);

  useEffect(() => {
    if (!selectedEvent) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedEvent(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedEvent]);

  const scrollByStep = (dir: -1 | 1) => {
    scrollerRef.current?.scrollBy({ left: dir * 380, behavior: 'smooth' });
  };

  const handleRsvp = (e: React.MouseEvent<HTMLButtonElement>, ev: ClubEvent) => {
    e.stopPropagation();
    if (!claimedIds.includes(ev.id)) {
      const rect = e.currentTarget.getBoundingClientRect();
      confetti({
        particleCount: 36,
        spread: 60,
        origin: {
          x: (rect.left + rect.width / 2) / window.innerWidth,
          y: (rect.top + rect.height / 2) / window.innerHeight,
        },
        colors: ['#7C3AED', '#A78BFA', '#DDD6FE', '#FFFFFF'],
      });
    }
    onToggleClaim(ev.id);
  };

  const isAnyHovered = hoveredId !== null;
  const isScrollable = visible.length > 3;

  return (
    <>
      <section
        id="upcoming"
        className="relative bg-[#07050C] border-b border-white/[0.08] py-16 lg:py-24 overflow-hidden"
      >
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="font-mono text-xs text-[#A78BFA] mb-2">
                LGTM COMMUNITY CALENDAR · {visible.length} {visible.length === 1 ? 'event' : 'events'}
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-white leading-[1.06]">
                Upcoming programs.
              </h2>
              <p className="text-sm text-white/55 mt-2">
                Three confirmed events coming up. Open a card for details and registration links.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Filter Tabs */}
              <div
                role="group"
                aria-label="Filter upcoming programs"
                className="inline-flex flex-wrap items-center gap-1 p-1 bg-white/[0.04] border border-white/[0.09] rounded-lg"
              >
                {FILTERS.map((cat) => {
                  const active = filter === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => {
                        setHoveredId(null);
                        setFilter(cat);
                        scrollerRef.current?.scrollTo({ left: 0, behavior: 'smooth' });
                      }}
                      aria-pressed={active}
                      className={`relative px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active ? 'text-white' : 'text-white/60 hover:text-white'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="metroFilterPill"
                          transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                          className="absolute inset-0 bg-[#7C3AED] rounded-md"
                        />
                      )}
                      <span className="relative z-10">{cat}</span>
                    </button>
                  );
                })}
              </div>

              {/* Scroll Controls */}
              {isScrollable && (
                <div className="hidden sm:flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => scrollByStep(-1)}
                    aria-label="Previous stops"
                    className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-white/15 text-white hover:border-[#A78BFA] hover:bg-white/[0.04] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollByStep(1)}
                    aria-label="Next stops"
                    className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-[#7C3AED] hover:bg-[#6D28D9] text-white transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Sleek Horizontal Transit Road Track */}
        <div
          ref={scrollerRef}
          className="relative w-full overflow-x-auto pb-4 pt-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <div className="relative w-max min-w-full px-5 sm:px-8 lg:px-[max(2rem,calc((100vw-1240px)/2+2rem))]">
            <div className="relative flex items-start gap-6">
              {visible.map((ev, idx) => {
                const isHovered = hoveredId === ev.id;
                const dimmed = isAnyHovered && !isHovered;
                const isLast = idx === visible.length - 1;

                return (
                  <div
                    key={ev.id}
                    onMouseEnter={() => setHoveredId(ev.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    className={`relative w-[300px] sm:w-[340px] shrink-0 flex flex-col transition-all duration-300 ease-out ${
                      isHovered ? 'z-30' : 'z-0'
                    } ${dimmed ? 'grayscale brightness-[0.35] opacity-20' : 'grayscale-0 brightness-100 opacity-100'}`}
                  >
                    {/* Program Card */}
                    <article
                      role="button"
                      tabIndex={0}
                      onFocus={() => setHoveredId(ev.id)}
                      onBlur={() => setHoveredId(null)}
                      onClick={() => setSelectedEvent(ev)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedEvent(ev);
                        }
                      }}
                      aria-label={`Open catalogue for ${ev.title}`}
                      className={`group relative w-full text-left rounded-xl overflow-visible bg-[#100C18] border transition-all duration-300 ease-out cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4B5FD] ${
                        isHovered
                          ? '-translate-y-2 border-[#A78BFA]/80 shadow-[0_20px_44px_-16px_rgba(0,0,0,0.9)]'
                          : 'border-white/[0.1] hover:border-[#A78BFA]/60'
                      }`}
                    >
                      {/* Typographic event poster — upcoming events use posters, not past-event photography */}
                      <div
                        className="relative w-full overflow-hidden rounded-t-xl aspect-[16/10] flex flex-col justify-between p-5 sm:p-6"
                        style={{
                          background: ev.id === 'hack-the-new-year-2027'
                            ? 'radial-gradient(circle at 82% 18%, rgba(196,255,62,.28), transparent 28%), linear-gradient(135deg,#17152A 0%,#39206D 55%,#100C18 100%)'
                            : ev.id === 'builders-brews-bengaluru-jan-16'
                            ? 'radial-gradient(circle at 85% 15%, rgba(255,79,216,.3), transparent 30%), linear-gradient(135deg,#24102D 0%,#5A236D 55%,#100C18 100%)'
                            : 'radial-gradient(circle at 82% 18%, rgba(255,224,51,.25), transparent 30%), linear-gradient(135deg,#21172D 0%,#49316D 55%,#100C18 100%)'
                        }}
                      >
                        <div className="absolute inset-0 opacity-[0.14]" aria-hidden="true" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,.22) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.22) 1px, transparent 1px)', backgroundSize: '28px 28px' }} />
                        <div className="relative z-10 flex items-start justify-between gap-3">
                          <span className="font-mono text-[10px] sm:text-xs tracking-[0.18em] uppercase text-white/75">LGTM presents</span>
                          <span className="font-mono text-[10px] sm:text-xs tracking-wider text-white/75 border border-white/25 rounded-full px-2.5 py-1">{ev.city}</span>
                        </div>
                        <div className="relative z-10 max-w-[90%]">
                          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C4B5FD] mb-2">{ev.dateShort}</p>
                          <p className="font-display text-3xl sm:text-4xl font-black leading-[0.94] tracking-[-0.04em] text-white">
                            {ev.id === 'hack-the-new-year-2027' ? <>HACK THE<br />NEW YEAR</> : ev.id === 'builders-brews-bengaluru-jan-16' ? <>BUILDERS<br /><span className="text-[#FFB4F0]">&amp; BREWS</span></> : <>BUILDERS<br /><span className="text-[#FFE033]">&amp; BREWS</span></>}
                          </p>
                          <p className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.18em] text-white/70 mt-3">{ev.id === 'hack-the-new-year-2027' ? '2027 · 3-day hackathon' : ev.id === 'builders-brews-bengaluru-jan-16' ? 'Bengaluru edition' : 'Nebius · Delhi edition'}</p>
                        </div>
                      </div>

                      {/* Hover details sit to the right of the focused card */}
                      <div
                        aria-hidden={!isHovered}
                        className={`absolute left-full top-3 ml-10 w-[270px] sm:w-[310px] z-50 pointer-events-none rounded-xl border border-white/10 bg-[#08060F]/90 backdrop-blur-md p-5 shadow-[0_18px_50px_rgba(0,0,0,0.65)] transition-all duration-300 ease-out ${
                          isHovered
                            ? 'translate-x-0 opacity-100'
                            : 'translate-x-2 opacity-0'
                        }`}
                      >
                        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#C4B5FD] mb-3">
                          {ev.kind} · {ev.dateShort}
                        </p>
                        <p className="text-sm sm:text-[15px] text-white leading-relaxed font-semibold">
                          {ev.blurb}
                        </p>
                        <div className="mt-4 space-y-2 text-xs text-white">
                          <div className="flex items-start gap-2">
                            <MapPin className="w-3.5 h-3.5 text-white shrink-0 mt-0.5" aria-hidden="true" />
                            <span>{ev.spot} · {ev.city}</span>
                          </div>
                          <div className="flex items-start gap-2">
                            <Clock className="w-3.5 h-3.5 text-white shrink-0 mt-0.5" aria-hidden="true" />
                            <span>{ev.time}</span>
                          </div>
                        </div>
                      </div>

                      {/* Card Footer */}
                      <div className="p-4 rounded-b-xl">
                        <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                          <span className="text-[#C4B5FD] tabular-nums">{ev.kind}</span>
                          <span className="text-white/45 tabular-nums">
                            UPCOMING
                          </span>
                        </div>

                        <h3 className="font-display text-lg font-bold text-white leading-snug mt-1.5 line-clamp-2 min-h-[3.1rem]">
                          {ev.title}
                        </h3>

                        {/* Quick Hover Action Row */}
                        <div className="mt-3.5 flex items-center justify-between gap-2 text-xs">
                          <span className="inline-flex items-center gap-1 font-semibold text-white/80 group-hover:text-[#DDD6FE] transition-colors">
                            Open catalogue
                            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </span>

                          {ev.lumaUrl && (
                            <a
                              href={ev.lumaUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="inline-flex items-center gap-1 font-mono text-[11px] text-[#A78BFA] hover:text-white transition-colors"
                            >
                              Luma
                              <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                            </a>
                          )}
                          {ev.unstopUrl && (
                            <a
                              href={ev.unstopUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="inline-flex items-center gap-1 font-mono text-[11px] text-[#C4FF3E] hover:text-white transition-colors"
                            >
                              Unstop
                              <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                            </a>
                          )}
                        </div>
                      </div>
                    </article>

                    {/* Clean Vertical Pin + Horizontal Dashed Road Line */}
                    <div className="relative pt-7 mt-1">
                      {/* Vertical stem from card to station dot */}
                      <span
                        aria-hidden="true"
                        className={`absolute left-7 top-0 w-px h-7 transition-colors duration-200 ${
                          isHovered ? 'bg-[#A78BFA]' : 'bg-white/20'
                        }`}
                      />

                      {/* Horizontal dashed road segment running to next stop */}
                      {!isLast && (
                        <span
                          aria-hidden="true"
                          className="absolute left-12 right-[-24px] top-[39px] h-[2px]"
                          style={{
                            backgroundImage:
                              'repeating-linear-gradient(to right, rgba(167,139,250,0.45) 0px, rgba(167,139,250,0.45) 8px, transparent 8px, transparent 16px)',
                          }}
                        />
                      )}

                      {/* Station Circle + Date & City */}
                      <div className="flex items-center gap-3.5 pl-3">
                        <button
                          type="button"
                          onClick={() => setSelectedEvent(ev)}
                          aria-label={`Stop ${idx + 1}: ${ev.title}`}
                          className={`relative z-10 w-8 h-8 rounded-full font-mono text-[11px] font-semibold tabular-nums flex items-center justify-center transition-all duration-200 cursor-pointer shrink-0 ${
                            isHovered
                              ? 'bg-[#7C3AED] text-white border border-[#DDD6FE] scale-110'
                              : 'bg-[#100C18] text-[#C4B5FD] border border-white/25'
                          }`}
                        >
                          {String(idx + 1).padStart(2, '0')}
                        </button>

                        <div className="leading-tight">
                          <p className="font-mono text-xs text-white font-semibold tabular-nums">
                            {ev.dateShort}
                          </p>
                          <p className="text-[11px] text-white/50 mt-0.5">{ev.city}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Minimal Horizontal Progress Line */}
        {isScrollable && (
          <div className="max-w-[1240px] mx-auto px-5 sm:px-8 mt-6 flex items-center justify-between gap-4">
            <div className="flex-1 max-w-xs h-[2px] bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#7C3AED] rounded-full transition-all duration-150"
                style={{ width: `${Math.max(18, scrollPct * 100)}%` }}
              />
            </div>
            <span className="font-mono text-[11px] text-white/40">
              Swipe or use arrows
            </span>
          </div>
        )}
      </section>

      {/* CATALOGUE MODAL WITH DIRECT LUMA REGISTRATION */}
      <AnimatePresence>
        {selectedEvent && (() => {
          const ev = selectedEvent;
          const claimed = claimedIds.includes(ev.id);

          return (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setSelectedEvent(null)}
              role="dialog"
              aria-modal="true"
              aria-labelledby="catalogue-title"
              className="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-6 bg-[#05030A]/85 backdrop-blur-sm"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.94, y: 18 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 12 }}
                transition={{ type: 'spring', stiffness: 280, damping: 24 }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-white/15 bg-[#100C18] shadow-[0_30px_70px_-20px_rgba(0,0,0,0.9)]"
              >
                <button
                  type="button"
                  onClick={() => setSelectedEvent(null)}
                  aria-label="Close catalogue"
                  className="absolute top-4 right-4 z-20 w-9 h-9 rounded-md bg-[#05040A]/80 backdrop-blur-sm border border-white/20 text-white hover:border-[#DDD6FE] inline-flex items-center justify-center cursor-pointer transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>

                <div
                  className="relative w-full aspect-[16/9] overflow-hidden border-b border-white/[0.08] flex flex-col justify-between p-7"
                  style={{
                    background: ev.id === 'hack-the-new-year-2027'
                      ? 'radial-gradient(circle at 82% 18%, rgba(196,255,62,.28), transparent 28%), linear-gradient(135deg,#17152A 0%,#39206D 55%,#100C18 100%)'
                      : ev.id === 'builders-brews-bengaluru-jan-16'
                      ? 'radial-gradient(circle at 85% 15%, rgba(255,79,216,.3), transparent 30%), linear-gradient(135deg,#24102D 0%,#5A236D 55%,#100C18 100%)'
                      : 'radial-gradient(circle at 82% 18%, rgba(255,224,51,.25), transparent 30%), linear-gradient(135deg,#21172D 0%,#49316D 55%,#100C18 100%)'
                  }}
                >
                  <span className="font-mono text-xs tracking-[0.2em] uppercase text-white/75">LGTM presents · {ev.city}</span>
                  <div>
                    <p className="font-mono text-sm uppercase tracking-[0.2em] text-[#C4B5FD] mb-3">{ev.dateShort}</p>
                    <p className="font-display text-5xl sm:text-6xl font-black leading-[0.92] tracking-[-0.04em] text-white">
                      {ev.id === 'hack-the-new-year-2027' ? <>HACK THE<br />NEW YEAR</> : <>BUILDERS<br /><span className={ev.id === 'builders-brews-bengaluru-jan-16' ? 'text-[#FFB4F0]' : 'text-[#FFE033]'}>&amp; BREWS</span></>}
                    </p>
                    <p className="font-mono text-xs uppercase tracking-[0.18em] text-white/70 mt-4">{ev.id === 'hack-the-new-year-2027' ? '2027 · 3-day hackathon' : ev.id === 'builders-brews-bengaluru-jan-16' ? 'Bengaluru edition' : 'Nebius · Delhi edition'}</p>
                  </div>
                </div>

                <div className="p-6 sm:p-8">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#C4B5FD]">
                    <span>{ev.kind}</span>
                    <span className="text-white/25" aria-hidden="true">·</span>
                    <span>{ev.city}</span>
                    <span className="text-white/25" aria-hidden="true">·</span>
                    <span className="tabular-nums">{ev.dateShort}</span>
                  </div>

                  <h3
                    id="catalogue-title"
                    className="font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.025em] text-white leading-tight mt-2"
                  >
                    {ev.title}
                  </h3>

                  <p className="text-sm sm:text-base text-white/70 leading-relaxed mt-3">
                    {ev.blurb}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-5 mt-6 border-y border-white/10 text-xs">
                    <div className="flex items-start gap-2.5">
                      <Calendar className="w-4 h-4 text-[#A78BFA] shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <p className="text-white/45 font-mono">Date &amp; time</p>
                        <p className="text-white font-semibold mt-0.5">{ev.dateShort}</p>
                        <p className="text-white/60 flex items-center gap-1 mt-0.5">
                          <Clock className="w-3 h-3" aria-hidden="true" />
                          {ev.time}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <MapPin className="w-4 h-4 text-[#A78BFA] shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <p className="text-white/45 font-mono">Venue</p>
                        <p className="text-white font-semibold mt-0.5">{ev.spot}</p>
                        <p className="text-white/60 mt-0.5">{ev.city}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <Users className="w-4 h-4 text-[#A78BFA] shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <p className="text-white/45 font-mono">Hosted by</p>
                        <p className="text-white font-semibold mt-0.5">{ev.host}</p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6">
                    <div>
                      <p className="font-mono text-xs text-[#A78BFA] mb-2.5">
                        What you get
                      </p>
                      <ul className="space-y-2 text-sm text-white/75">
                        {ev.perks.map((perk) => (
                          <li key={perk} className="flex items-start gap-2">
                            <span className="text-[#A78BFA] mt-0.5" aria-hidden="true">·</span>
                            <span>{perk}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <p className="font-mono text-xs text-[#A78BFA] mb-2.5">
                        What to bring
                      </p>
                      <ul className="space-y-2 text-sm text-white/75">
                        {ev.bring.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span className="text-[#DDD6FE] mt-0.5" aria-hidden="true">→</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-7 pt-5 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center gap-3">
                    {ev.lumaUrl && (
                      <a
                        href={ev.lumaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-white bg-[#7C3AED] hover:bg-[#6D28D9] rounded-md transition-colors whitespace-nowrap"
                      >
                        Register on Luma
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </a>
                    )}

                    {ev.unstopUrl && (
                      <a
                        href={ev.unstopUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-[#100C18] bg-[#C4FF3E] hover:bg-[#D7FF7A] rounded-md transition-colors whitespace-nowrap"
                      >
                        Register on Unstop
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </a>
                    )}

                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.95 }}
                      onClick={(e) => handleRsvp(e, ev)}
                      className={`inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        claimed
                          ? 'bg-[#DDD6FE] text-[#05040A]'
                          : 'border border-white/20 text-white hover:border-[#C4B5FD]'
                      }`}
                    >
                      {claimed ? (
                        <>
                          <Check className="w-4 h-4" aria-hidden="true" />
                          Saved
                        </>
                      ) : (
                        <>
                          <Ticket className="w-4 h-4" aria-hidden="true" />
                          Save Spot
                        </>
                      )}
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          );
        })()}
      </AnimatePresence>
    </>
  );
}

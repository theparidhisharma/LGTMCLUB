import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Plus } from 'lucide-react';
import { LgtmMascot } from './LgtmMascot';

type FaqCategory = 'All' | 'Companies' | 'Campuses' | 'Builders';

interface FaqItem {
  id: string;
  category: Exclude<FaqCategory, 'All'>;
  question: string;
  answer: string;
}

const CATEGORIES: FaqCategory[] = ['All', 'Companies', 'Campuses', 'Builders'];

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'what-is-lgtm',
    category: 'Builders',
    question: 'What is LGTM (lgtmclub.in)?',
    answer:
      'LGTM — short for "Looks Good To Me" — is Delhi NCR’s student builder and tech community. We bring together student developers, engineering campuses, and tech companies through hands-on hackathons, AI challenges, CTFs, workshops, and live demo nights.',
  },
  {
    id: 'who-should-partner',
    category: 'Companies',
    question: 'Who should partner with LGTM?',
    answer:
      'Startups, developer-tool teams, enterprises, and accelerator cohorts looking to launch in India, test new APIs or SDKs with real builders, gather candid developer feedback, drive signups, or hire standout engineering talent.',
  },
  {
    id: 'event-formats',
    category: 'Companies',
    question: 'What program formats can we run together?',
    answer:
      'We run 8 formats end to end: 24–36 hour Hackathons, multi-day Buildathons, AI Challenges, live Security CTFs, Campus Workshops, API & SDK Sprints, Meetups & Speaker Nights, and Accelerator & Hiring Drives.',
  },
  {
    id: 'timeline',
    category: 'Companies',
    question: 'How long does it take to go from brief to event day?',
    answer:
      'A typical sprint takes about 4 weeks: Week 1 locks the brief and challenge track, Weeks 2–3 handle campus rollout and builder vetting, Event Day runs full on-ground operations, and Week 4 delivers a transparent wrap-up report.',
  },
  {
    id: 'campus-collab',
    category: 'Campuses',
    question: 'How can engineering colleges or student clubs collaborate?',
    answer:
      'If you run a tech society or manage campus programs in Delhi NCR (or beyond), reach out to host an industry-backed workshop, hackathon, or demo day directly inside your auditorium with partner mentors and real API tracks.',
  },
  {
    id: 'join-as-builder',
    category: 'Builders',
    question: 'How do student builders join events?',
    answer:
      'Browse the upcoming stops in our Delhi NCR route above and click through to the Luma link to grab a seat. You can also explore the Community playground to share builds and stay in the loop.',
  },
  {
    id: 'post-event-report',
    category: 'Companies',
    question: 'What do partners receive after the program wraps?',
    answer:
      'Every partner receives a concise wrap-up report covering verified signups and reach, shipped GitHub repositories, candid developer experience (DX) feedback, event photos/recaps, and a curated shortlist of builders worth interviewing.',
  },
  {
    id: 'contact-cofounders',
    category: 'Campuses',
    question: 'How can we reach the co-founders directly?',
    answer:
      'You can email Paridhi Sharma (paridhi0203sharma@gmail.com) or Nandinee (nandinee.official@gmail.com) directly, book a 30-minute intro call below, or send a quick program brief and our team will reply promptly.',
  },
];

interface FaqSectionProps {
  onScrollToContact: () => void;
}

export function FaqSection({ onScrollToContact }: FaqSectionProps) {
  const [category, setCategory] = useState<FaqCategory>('All');
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  const visible = useMemo(() => {
    if (category === 'All') return FAQ_ITEMS;
    return FAQ_ITEMS.filter((item) => item.category === category);
  }, [category]);

  return (
    <section
      id="faq"
      className="bg-[#05040A] border-b border-white/[0.08] py-20 lg:py-28"
    >
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Editorial Column */}
        <div className="lg:col-span-5 lg:sticky lg:top-24">
          <p className="font-mono text-xs text-[#A78BFA] mb-2.5">Q&amp;A</p>
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] text-white leading-[1.04]">
            Questions, answered.
          </h2>
          <p className="text-sm sm:text-base text-white/60 leading-relaxed mt-4 max-w-sm">
            Everything partners, engineering colleges, and student builders usually ask before working with LGTM.
          </p>

          {/* Interactive Category Filter Tabs */}
          <div
            role="group"
            aria-label="Filter questions"
            className="inline-flex flex-wrap items-center gap-1 p-1 mt-7 bg-white/[0.04] border border-white/[0.09] rounded-lg"
          >
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setCategory(cat);
                    const first =
                      cat === 'All'
                        ? FAQ_ITEMS[0]
                        : FAQ_ITEMS.find((x) => x.category === cat);
                    if (first) setOpenId(first.id);
                  }}
                  aria-pressed={active}
                  className={`relative px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active ? 'text-white' : 'text-white/60 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="faqCategoryTab"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 bg-[#7C3AED] rounded-md"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-9 pt-6 border-t border-white/[0.09] flex items-center justify-between gap-4 max-w-sm">
            <div>
              <p className="text-sm font-semibold text-white">Still have a question?</p>
              <button
                type="button"
                onClick={onScrollToContact}
                className="mt-1 inline-flex items-center gap-1.5 text-xs font-semibold text-[#C4B5FD] hover:text-white transition-colors cursor-pointer"
              >
                Reach out to the team
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
            <LgtmMascot size="sm" mood="curious" trackCursor bubbleSide="top" />
          </div>
        </div>

        {/* Right Smooth Hairline Accordion Column */}
        <div className="lg:col-span-7 border-t border-white/[0.12]">
          <AnimatePresence initial={false} mode="popLayout">
            {visible.map((item, idx) => {
              const isOpen = openId === item.id;
              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                  className="border-b border-white/[0.12]"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? '' : item.id)}
                    className="w-full py-6 flex items-start justify-between gap-6 text-left group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A78BFA] rounded"
                  >
                    <div>
                      <div className="flex items-center gap-2 font-mono text-[11px] text-white/45 mb-1.5 tabular-nums">
                        <span className="text-[#A78BFA]">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{item.category}</span>
                      </div>
                      <h3
                        className={`font-display text-lg sm:text-xl font-bold tracking-[-0.015em] transition-colors ${
                          isOpen
                            ? 'text-[#DDD6FE]'
                            : 'text-white group-hover:text-[#DDD6FE]'
                        }`}
                      >
                        {item.question}
                      </h3>
                    </div>

                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.2 }}
                      className={`mt-2 w-8 h-8 rounded-full border inline-flex items-center justify-center shrink-0 transition-colors ${
                        isOpen
                          ? 'bg-[#7C3AED] border-[#7C3AED] text-white'
                          : 'border-white/20 text-white/75 group-hover:border-[#A78BFA]'
                      }`}
                    >
                      <Plus className="w-4 h-4" aria-hidden="true" />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="answer"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 pr-10 text-sm sm:text-[15px] text-white/70 leading-relaxed max-w-2xl">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

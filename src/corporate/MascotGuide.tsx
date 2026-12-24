import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { LgtmMascot, MascotMood } from './LgtmMascot';

interface SectionReaction {
  id: string;
  mood: MascotMood;
  hint: string;
}

const SECTION_REACTIONS: SectionReaction[] = [
  { id: 'corp-top', mood: 'waving', hint: 'hey! scroll down' },
  { id: 'upcoming', mood: 'curious', hint: 'hover a stop!' },
  { id: 'ecosystem', mood: 'happy', hint: '3 sides, 1 loop' },
  { id: 'offerings', mood: 'working', hint: 'hover for reels' },
  { id: 'process', mood: 'working', hint: '4-week sprint' },
  { id: 'team', mood: 'happy', hint: 'say hi to us!' },
  { id: 'faq', mood: 'curious', hint: 'got questions?' },
  { id: 'contact', mood: 'happy', hint: "let's book a meet" },
];

/**
 * Floating scroll-companion mascot in the bottom-right corner on desktop.
 * Reacts to the section currently in view with matching moods and short quips,
 * and can be dismissed cleanly with a tiny close button on hover.
 */
export function MascotGuide() {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [reaction, setReaction] = useState<SectionReaction>(SECTION_REACTIONS[0]);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 360);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const elements = SECTION_REACTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const best = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!best) return;
        const found = SECTION_REACTIONS.find((s) => s.id === best.target.id);
        if (found) setReaction(found);
      },
      { threshold: [0.25, 0.5, 0.7] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  if (dismissed) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.85 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.85 }}
          transition={{ type: 'spring', stiffness: 300, damping: 24 }}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          className="hidden lg:flex fixed bottom-6 right-6 z-40 items-center group"
        >
          {/* Tiny dismiss affordance shown on hover */}
          <button
            type="button"
            onClick={() => setDismissed(true)}
            aria-label="Hide LGTM buddy"
            className={`absolute -top-2 -right-2 z-40 w-5 h-5 rounded-full bg-[#130E20] border border-white/25 text-white/70 hover:text-white hover:border-[#A78BFA] inline-flex items-center justify-center transition-opacity cursor-pointer ${
              hovered ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            <X className="w-3 h-3" aria-hidden="true" />
          </button>

          <LgtmMascot
            size="md"
            mood={reaction.mood}
            trackCursor
            bubbleSide="left"
            hint={hovered ? reaction.hint : null}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

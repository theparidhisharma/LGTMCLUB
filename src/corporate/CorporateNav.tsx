import { useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Menu, X } from 'lucide-react';

interface CorporateNavProps {
  onOpenCommunity: () => void;
  onScrollToContact: () => void;
}

export function CorporateNav({ onOpenCommunity, onScrollToContact }: CorporateNavProps) {
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 260, damping: 32, restDelta: 0.001 });

  return (
    <header className="sticky top-0 z-50 bg-[#05040A]/95 border-b border-white/[0.08]">
      <motion.div
        style={{ scaleX }}
        className="h-[2px] bg-[#7C3AED] origin-left w-full"
        aria-hidden="true"
      />

      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text wordmark */}
        <a
          href="#corp-top"
          className="font-display text-lg font-extrabold tracking-tight text-white whitespace-nowrap shrink-0 hover:text-[#A78BFA] transition-colors"
        >
          LGTM
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          <a
            href="#offerings"
            className="text-sm font-medium text-white/65 hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            Formats
          </a>
          <a
            href="#upcoming"
            className="text-sm font-medium text-white/65 hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            Programs
          </a>
          <a
            href="#team"
            className="text-sm font-medium text-white/65 hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            Team
          </a>
          <a
            href="#faq"
            className="text-sm font-medium text-white/65 hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            Q&amp;A
          </a>
          <button
            type="button"
            onClick={onOpenCommunity}
            className="text-sm font-medium text-white/65 hover:text-[#C4B5FD] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Community
          </button>
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onScrollToContact}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2 text-xs font-semibold text-white bg-[#7C3AED] hover:bg-[#6D28D9] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Partner
          </button>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 text-white border border-white/15 rounded-md cursor-pointer"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-white/[0.08] bg-[#0B0912] px-5 py-4 space-y-1">
          <a
            href="#offerings"
            onClick={() => setOpen(false)}
            className="block py-3 text-sm font-medium text-white/80 border-b border-white/[0.06]"
          >
            Formats
          </a>
          <a
            href="#upcoming"
            onClick={() => setOpen(false)}
            className="block py-3 text-sm font-medium text-white/80 border-b border-white/[0.06]"
          >
            Programs
          </a>
          <a
            href="#team"
            onClick={() => setOpen(false)}
            className="block py-3 text-sm font-medium text-white/80 border-b border-white/[0.06]"
          >
            Team
          </a>
          <a
            href="#faq"
            onClick={() => setOpen(false)}
            className="block py-3 text-sm font-medium text-white/80 border-b border-white/[0.06]"
          >
            Q&amp;A
          </a>
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              onOpenCommunity();
            }}
            className="w-full text-left py-3 text-sm font-medium text-[#C4B5FD] border-b border-white/[0.06] cursor-pointer"
          >
            Community
          </button>
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              onScrollToContact();
            }}
            className="mt-4 w-full py-3 px-4 text-sm font-semibold text-white bg-[#7C3AED] hover:bg-[#6D28D9] rounded-md cursor-pointer"
          >
            Work With Us
          </button>
        </div>
      )}
    </header>
  );
}

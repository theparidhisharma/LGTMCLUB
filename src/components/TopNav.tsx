import { useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ArrowLeft, Menu, X } from 'lucide-react';

interface TopNavProps {
  onPartnerClick: () => void;
  onBackToCorporate: () => void;
}

const LINKS = [
  { href: '#programs', label: 'Programs' },
  { href: '#hack-lab', label: 'PR Lab' },
  { href: '#builds', label: 'Builds' },
  { href: '#partner', label: 'Hubs' },
];

export function TopNav({ onPartnerClick, onBackToCorporate }: TopNavProps) {
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 260, damping: 32, restDelta: 0.001 });

  return (
    <header className="sticky top-0 z-50 bg-[#FFFBF0] border-b-[3px] border-[#111111]">
      <motion.div
        style={{ scaleX }}
        className="h-1.5 bg-[#FF3B30] origin-left w-full"
        aria-hidden="true"
      />

      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Wordmark */}
        <a
          href="#top"
          className="font-display text-2xl font-extrabold tracking-tight text-[#111111] whitespace-nowrap shrink-0 hover:text-[#7C3AED] transition-colors"
        >
          LGTM Club
        </a>

        {/* Zone 2: Concise single-line links + Corporate switcher */}
        <nav aria-label="Community navigation" className="hidden md:flex items-center gap-7">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-bold text-[#111111] hover:text-[#FF3B30] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={onBackToCorporate}
            className="inline-flex items-center gap-1 text-sm font-bold text-[#7C3AED] hover:text-[#111111] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            Corporate Site
          </button>
        </nav>

        {/* Zone 3: 1 loud primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onPartnerClick}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2 text-sm font-bold text-white bg-[#111111] border-[2.5px] border-[#111111] shadow-hard-sm hover:bg-[#FF3B30] hover:-translate-y-0.5 active:translate-y-0.5 transition-all whitespace-nowrap shrink-0 cursor-pointer"
          >
            Join LGTM
          </button>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 border-[2.5px] border-[#111111] bg-[#FFE033] text-[#111111] cursor-pointer"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t-[3px] border-[#111111] bg-[#FFE033] px-5 py-4">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onBackToCorporate();
              }}
              className="py-2.5 text-left text-base font-display font-bold text-[#7C3AED] flex items-center gap-1.5 border-b-2 border-[#111111]/20 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              Back to Corporate Site
            </button>
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="py-2.5 text-lg font-display font-bold text-[#111111] border-b-2 border-[#111111]/20"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onPartnerClick();
              }}
              className="mt-2 w-full py-3 px-4 text-sm font-bold text-white bg-[#111111] border-[2.5px] border-[#111111] cursor-pointer"
            >
              Join LGTM
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}

import { useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { soundFx } from '../corporate/three/glUtils';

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
    <header className="sticky top-0 z-50 bg-[#F5F3FF] border-b-[3px] border-[#160A2B]">
      <motion.div
        style={{ scaleX }}
        className="h-1.5 bg-[#7C3AED] origin-left w-full"
        aria-hidden="true"
      />

      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          onClick={() => soundFx.playTick(760)}
          className="font-display text-2xl font-extrabold tracking-tight text-[#160A2B] whitespace-nowrap shrink-0 hover:text-[#7C3AED] transition-colors"
        >
          LGTM Club
        </a>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => soundFx.playTick(680)}
              className="text-sm font-bold text-[#160A2B] hover:text-[#7C3AED] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4 shrink-0">
          <button
            type="button"
            onClick={() => {
              soundFx.playTick(620);
              onBackToCorporate();
            }}
            className="hidden sm:inline-flex items-center text-xs font-bold text-[#160A2B]/65 hover:text-[#7C3AED] transition-colors whitespace-nowrap cursor-pointer"
          >
            ← Corporate Site
          </button>
          <button
            type="button"
            onClick={() => {
              soundFx.playKeyThock(2, true);
              onPartnerClick();
            }}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2 text-sm font-bold text-white bg-[#160A2B] border-[2.5px] border-[#160A2B] shadow-hard-plum-sm hover:bg-[#7C3AED] hover:-translate-y-0.5 active:translate-y-0.5 transition-all whitespace-nowrap shrink-0 cursor-pointer"
          >
            Join LGTM
          </button>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 border-[2.5px] border-[#160A2B] bg-[#C4B5FD] text-[#160A2B] cursor-pointer"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t-[3px] border-[#160A2B] bg-[#DDD6FE] px-5 py-4">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onBackToCorporate();
              }}
              className="py-2.5 text-lg font-display font-bold text-[#7C3AED] text-left border-b-2 border-[#160A2B]/20 cursor-pointer"
            >
              ← Corporate Site
            </button>
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="py-2.5 text-lg font-display font-bold text-[#160A2B] border-b-2 border-[#160A2B]/20"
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
              className="mt-2 w-full py-3 px-4 text-sm font-bold text-white bg-[#7C3AED] border-[2.5px] border-[#160A2B] cursor-pointer"
            >
              Join LGTM
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}

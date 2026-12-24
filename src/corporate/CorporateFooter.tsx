import { ArrowUpRight } from 'lucide-react';
import { CORP_IMAGES } from './corporateData';
import { LgtmMascot } from './LgtmMascot';

interface CorporateFooterProps {
  onOpenCommunity: () => void;
}

export function CorporateFooter({ onOpenCommunity }: CorporateFooterProps) {
  return (
    <footer className="relative overflow-hidden bg-[#05040A] border-t border-white/[0.1]">
      {/* Full-bleed orientation photo at 30% opacity */}
      <img
        src={CORP_IMAGES.orientation}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center opacity-30"
      />

      {/* Subtle readability gradient scrim tuned for the 30% visible crowd photo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(5,4,10,0.68) 0%, rgba(5,4,10,0.28) 55%, rgba(5,4,10,0.72) 100%)',
        }}
      />

      <div className="relative z-10 max-w-[1240px] mx-auto px-5 sm:px-8 pt-14 pb-8 flex flex-col justify-between min-h-[340px] sm:min-h-[420px]">
        {/* Top Metadata & Navigation Row */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-8">
          <div className="max-w-xs">
            <p className="font-mono text-xs text-[#DDD6FE] mb-2">New Delhi · NCR</p>
            <p className="text-sm text-white/80 leading-relaxed">
              Delhi&apos;s most wanted tech community connecting student builders, engineering campuses, and tech companies.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-7 gap-y-3 text-sm font-medium text-white/85">
            <a href="#upcoming" className="hover:text-[#DDD6FE] transition-colors">
              Programs
            </a>
            <a href="#offerings" className="hover:text-[#DDD6FE] transition-colors">
              Formats
            </a>
            <a href="#team" className="hover:text-[#DDD6FE] transition-colors">
              Team
            </a>
            <a href="#faq" className="hover:text-[#DDD6FE] transition-colors">
              Q&amp;A
            </a>
            <a href="#contact" className="hover:text-[#DDD6FE] transition-colors">
              Book a Meet
            </a>
            <button
              type="button"
              onClick={onOpenCommunity}
              className="inline-flex items-center gap-1 text-[#DDD6FE] hover:text-white transition-colors cursor-pointer"
            >
              Community
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Monumental Big LGTM Display Wordmark with Peeking Mascot */}
        <div className="mt-12 select-none">
          <div className="relative inline-block">
            <div className="hidden sm:block absolute -top-9 right-2 md:-top-12 md:right-6 z-20 rotate-[8deg]">
              <LgtmMascot
                size="xl"
                mood="waving"
                trackCursor
                bubbleSide="top"
              />
            </div>
            <p className="font-display font-extrabold tracking-[-0.06em] leading-[0.82] text-[clamp(5.2rem,22vw,16.5rem)] text-white/95">
              LGTM
            </p>
          </div>

          <div className="mt-5 pt-4 border-t border-white/20 flex flex-wrap items-center justify-between gap-4 text-xs text-white/75">
            <a
              href="mailto:hello@lgtmclub.in"
              className="font-mono hover:text-white transition-colors"
            >
              hello@lgtmclub.in
            </a>
            <span>New Delhi, India · © 2026 LGTM</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

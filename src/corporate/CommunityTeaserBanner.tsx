import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { LgtmMascot } from './LgtmMascot';

interface CommunityTeaserBannerProps {
  onOpenCommunity: () => void;
}

export function CommunityTeaserBanner({ onOpenCommunity }: CommunityTeaserBannerProps) {
  return (
    <section className="bg-[#05040A] border-b border-white/[0.08] py-20 lg:py-24">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-[#7E6AA8]/45 bg-[#120C21] p-8 sm:p-12 lg:p-16 flex flex-col lg:flex-row lg:items-center justify-between gap-10">
          <div className="relative z-10 max-w-2xl">
            <p className="font-mono text-xs text-[#C4B5FD] mb-3">Community playground</p>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-[1.04] text-white">
              Want the loud, playful side of LGTM?
            </h2>
            <p className="text-sm sm:text-base text-white/70 leading-relaxed mt-4 max-w-lg">
              Student builds, draggable stickers, the idea machine, and your own club pass — built for builders who want to hang out and ship.
            </p>
          </div>

          <div className="relative z-10 flex items-center gap-5 shrink-0">
            <div className="hidden sm:block">
              <LgtmMascot size="lg" mood="happy" trackCursor bubbleSide="top" />
            </div>
            <motion.button
              type="button"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
              onClick={onOpenCommunity}
              className="inline-flex items-center gap-2 px-7 py-4 text-sm font-bold text-[#05040A] bg-[#DDD6FE] hover:bg-white rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Check out Community
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}

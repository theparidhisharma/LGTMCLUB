import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Heart,
  RotateCw,
  Snowflake,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { HeroCharacterStage3D } from './HeroCharacterStage3D';
import { MagicIcePortal } from './MagicIcePortal';
import { CharacterTheme } from './buildLgtmCharacter3D';
import {
  isSoundMuted,
  playFrostFreeze,
  playPopSound,
  setSoundMuted,
  unlockAudio,
} from './soundEffects';

const HERO_BG_IMAGE = '/assets/aistudio/image_014de053.png';

interface CorporateHeroProps {
  onOpenCommunity: () => void;
  onScrollToContact: () => void;
}

const THEME_OPTIONS: Array<{ id: CharacterTheme; label: string; swatch: string }> = [
  { id: 'amethyst', label: 'Amethyst', swatch: 'bg-[#A855F7]' },
  { id: 'ice', label: 'Solid Ice', swatch: 'bg-[#7DD3FC]' },
  { id: 'sunset', label: 'Sunset', swatch: 'bg-[#F472B6]' },
  { id: 'obsidian', label: 'Chrome', swatch: 'bg-[#A1A1AA]' },
];

export function CorporateHero({ onOpenCommunity, onScrollToContact }: CorporateHeroProps) {
  const [theme, setTheme] = useState<CharacterTheme>('amethyst');
  const [twirlSignal, setTwirlSignal] = useState(0);
  const [boopSignal, setBoopSignal] = useState(0);
  const [autoSpin, setAutoSpin] = useState(false);
  const [muted, setMuted] = useState(() => isSoundMuted());
  const [bubbleMsg, setBubbleMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!bubbleMsg) return;
    const t = window.setTimeout(() => setBubbleMsg(null), 1900);
    return () => window.clearTimeout(t);
  }, [bubbleMsg]);

  const handleToggleMute = () => {
    unlockAudio();
    const next = !muted;
    setMuted(next);
    setSoundMuted(next);
    if (!next) playPopSound();
  };

  const handleThemeSelect = (next: CharacterTheme) => {
    unlockAudio();
    setTheme(next);
    if (next === 'ice') {
      playFrostFreeze();
      setBubbleMsg('Frozen solid!');
    } else {
      playPopSound();
      setBubbleMsg(next === 'sunset' ? 'Holo glow!' : next === 'obsidian' ? 'Brushed chrome' : 'Classic LGTM');
    }
  };

  const handleTwirl = () => {
    unlockAudio();
    setTwirlSignal((c) => c + 1);
  };

  const handleBoop = () => {
    unlockAudio();
    setBoopSignal((c) => c + 1);
  };

  const handleCastSpell = (spell: { theme: 'ice' | 'amethyst' | 'sunset'; text: string }) => {
    unlockAudio();
    setTheme(spell.theme);
    setTwirlSignal((c) => c + 1);
    setBubbleMsg(spell.theme === 'ice' ? 'Brrr! Ice reindeer!' : 'Magic cast!');
  };

  return (
    <section
      id="corp-top"
      className="relative bg-[#05040A] border-b border-white/[0.08] overflow-hidden"
    >
      {/* 1. User's Adobe auditorium photo as full-bleed background at 26% opacity (<= 30%) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src={HERO_BG_IMAGE}
          alt=""
          className="w-full h-full object-cover object-center opacity-[0.26] scale-[1.03]"
        />
        {/* Measured obsidian radial + vertical scrim so the crowd breathes through while type stays razor-sharp */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 70% 40%, rgba(124,58,237,0.16) 0%, rgba(5,4,10,0.48) 52%, rgba(5,4,10,0.88) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(5,4,10,0.72) 0%, rgba(5,4,10,0.28) 42%, rgba(5,4,10,0.74) 84%, rgba(5,4,10,0.96) 100%)',
          }}
        />
      </div>

      {/* Subtle atmospheric glow behind the 3D character */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute top-[18%] right-[6%] w-[460px] h-[460px] rounded-full blur-[120px] transition-colors duration-700 ${
          theme === 'ice'
            ? 'bg-sky-400/20'
            : theme === 'sunset'
            ? 'bg-pink-500/18'
            : 'bg-[#7C3AED]/22'
        }`}
      />

      <div className="relative z-10 max-w-[1240px] mx-auto px-5 sm:px-8 pt-6 pb-10 lg:pt-8 lg:pb-12">
        {/* Top Asymmetric Split: Editorial Left Copy + Giant Interactive 3D Character Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center min-h-[430px] lg:min-h-[470px]">
          {/* Left Copy Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col items-start"
          >
            <p className="font-mono text-xs text-[#C4B5FD] mb-3 tracking-wide">
              lgtmclub.in · New Delhi &amp; NCR
            </p>

            <h1 className="font-display text-[clamp(2.6rem,5.2vw,4.6rem)] font-extrabold tracking-[-0.04em] leading-[1.01] text-white [text-wrap:balance]">
              Delhi&apos;s most{' '}
              <span
                className={`transition-colors duration-500 ${
                  theme === 'ice'
                    ? 'text-sky-300'
                    : theme === 'sunset'
                    ? 'text-pink-300'
                    : 'text-[#A78BFA]'
                }`}
              >
                wanted
              </span>
              <br />
              tech community.
            </h1>

            <p className="text-sm sm:text-base text-white/70 leading-relaxed max-w-[46ch] mt-5 [text-wrap:balance]">
              Connecting 10,000+ student builders, engineering campuses, and tech companies through hackathons, AI challenges, CTFs, and API sprints.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 mt-7">
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                onClick={onScrollToContact}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#7C3AED] hover:bg-[#6D28D9] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Work With Us
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </motion.button>

              <button
                type="button"
                onClick={onOpenCommunity}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-white/90 hover:text-[#DDD6FE] border border-white/20 hover:border-[#A78BFA]/70 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer bg-[#05040A]/40"
              >
                Community
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Quiet Proof Ledger */}
            <div className="mt-8 pt-4 border-t border-white/15 flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-white/65 tabular-nums w-full max-w-md">
              <span>
                <strong className="font-display text-white font-bold mr-1">10,000+</strong>
                builders
              </span>
              <span className="text-white/25" aria-hidden="true">·</span>
              <span>
                <strong className="font-display text-[#C4B5FD] font-bold mr-1">8</strong>
                program formats
              </span>
              <span className="text-white/25" aria-hidden="true">·</span>
              <span>LGTM × Adobe</span>
            </div>
          </motion.div>

          {/* Right Interactive 3D Keycap-Cat Stage */}
          <div className="lg:col-span-6 flex flex-col items-center">
            <div className="relative w-full h-[340px] sm:h-[400px] lg:h-[430px]">
              {/* Speech Bubble Reaction */}
              <AnimatePresence>
                {bubbleMsg && (
                  <motion.div
                    key={bubbleMsg}
                    initial={{ opacity: 0, y: 10, scale: 0.88 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.9 }}
                    transition={{ type: 'spring', stiffness: 360, damping: 22 }}
                    className="pointer-events-none absolute top-4 left-1/2 -translate-x-1/2 z-30 px-3 py-1 rounded-md bg-[#DDD6FE] text-[#05040A] font-mono text-xs font-semibold shadow-lg whitespace-nowrap"
                  >
                    {bubbleMsg}
                  </motion.div>
                )}
              </AnimatePresence>

              <HeroCharacterStage3D
                theme={theme}
                twirlSignal={twirlSignal}
                boopSignal={boopSignal}
                autoSpin={autoSpin}
                onUserInteract={(msg) => setBubbleMsg(msg)}
              />
            </div>

            {/* Compact Unified 3D Control Dock right beneath the character (zero viewport occlusion) */}
            <div className="mt-1 inline-flex flex-wrap items-center justify-center gap-1.5 px-2.5 py-2 rounded-xl border border-white/15 bg-[#090612]/88">
              <button
                type="button"
                onClick={handleTwirl}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md bg-[#7C3AED] hover:bg-[#6D28D9] text-white transition-colors cursor-pointer whitespace-nowrap"
              >
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                Twirl
              </button>

              <button
                type="button"
                onClick={handleBoop}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border border-white/15 hover:border-[#A78BFA]/70 text-white/85 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
              >
                <Heart className="w-3.5 h-3.5" aria-hidden="true" />
                Boop
              </button>

              <button
                type="button"
                onClick={() => {
                  unlockAudio();
                  setAutoSpin((s) => !s);
                  playPopSound();
                }}
                aria-pressed={autoSpin}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                  autoSpin
                    ? 'border-[#C4B5FD] bg-[#7C3AED]/30 text-white'
                    : 'border-white/15 text-white/70 hover:text-white'
                }`}
              >
                <RotateCw className="w-3.5 h-3.5" aria-hidden="true" />
                Spin
              </button>

              <span className="h-4 w-px bg-white/15 mx-0.5 hidden sm:inline-block" aria-hidden="true" />

              {/* Theme Morph Swatches */}
              <div className="inline-flex items-center gap-1" role="group" aria-label="3D character material">
                {THEME_OPTIONS.map((opt) => {
                  const active = theme === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleThemeSelect(opt.id)}
                      title={opt.label}
                      aria-label={`Switch character to ${opt.label}`}
                      aria-pressed={active}
                      className={`w-6 h-6 rounded-full inline-flex items-center justify-center transition-transform cursor-pointer ${
                        active ? 'ring-2 ring-white scale-110' : 'opacity-70 hover:opacity-100'
                      }`}
                    >
                      <span className={`w-4 h-4 rounded-full ${opt.swatch}`} />
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={() => handleThemeSelect(theme === 'ice' ? 'amethyst' : 'ice')}
                  aria-label="Toggle solid ice mode"
                  title="Freeze Solid Ice"
                  className={`inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium rounded-md border transition-colors cursor-pointer ml-1 ${
                    theme === 'ice'
                      ? 'border-sky-300 bg-sky-300/20 text-sky-100'
                      : 'border-white/15 text-white/65 hover:text-sky-200 hover:border-sky-300/60'
                  }`}
                >
                  <Snowflake className="w-3 h-3" aria-hidden="true" />
                  Ice
                </button>
              </div>

              <span className="h-4 w-px bg-white/15 mx-0.5 hidden sm:inline-block" aria-hidden="true" />

              <button
                type="button"
                onClick={handleToggleMute}
                aria-label={muted ? 'Unmute cute 3D sounds' : 'Mute cute 3D sounds'}
                title={muted ? 'Unmute sound' : 'Mute sound'}
                className="inline-flex items-center justify-center w-7 h-7 rounded-md border border-white/15 text-white/75 hover:text-white hover:border-[#A78BFA] transition-colors cursor-pointer"
              >
                {muted ? <VolumeX className="w-3.5 h-3.5" aria-hidden="true" /> : <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />}
              </button>
            </div>

            <p className="mt-2 font-mono text-[11px] text-white/45 text-center">
              Drag to rotate · Click to boop · Double-click to twirl
            </p>
          </div>
        </div>

        {/* Bottom Hero Centerpiece: Gemini-Inspired Solid Ice Typing Portal */}
        <MagicIcePortal onCastSpell={handleCastSpell} />
      </div>
    </section>
  );
}

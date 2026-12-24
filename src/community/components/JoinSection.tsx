import { FormEvent, useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Check, Mail, Zap } from 'lucide-react';
import { HUB_CARDS, HubName, SUPERPOWERS } from '../data/communityData';
import { soundFx } from '../corporate/three/glUtils';

export interface StickerPass {
  id: string;
  handle: string;
  city: HubName;
  power: string;
  color: string;
}

interface JoinSectionProps {
  savedPass: StickerPass | null;
  onSavePass: (pass: StickerPass) => void;
}

const HUB_PURPLE_STYLES = [
  { bg: '#C4B5FD', dark: false },
  { bg: '#A855F7', dark: true },
  { bg: '#E9D5FF', dark: false },
  { bg: '#2E1065', dark: true },
];

const SWATCHES = ['#C4B5FD', '#A855F7', '#7C3AED', '#2E1065'];

export function JoinSection({ savedPass, onSavePass }: JoinSectionProps) {
  const [mode, setMode] = useState<'student' | 'company'>('student');
  const [handle, setHandle] = useState(savedPass?.handle || 'YOUR_HANDLE');
  const [city, setCity] = useState<HubName>(savedPass?.city || 'New Delhi');
  const [power, setPower] = useState(savedPass?.power || SUPERPOWERS[0]);
  const [color, setColor] = useState(
    savedPass?.color && SWATCHES.includes(savedPass.color) ? savedPass.color : SWATCHES[1]
  );
  const [error, setError] = useState('');
  const [stamped, setStamped] = useState(Boolean(savedPass));

  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [goal, setGoal] = useState('Campus Hackathon / Buildathon');
  const [partnerError, setPartnerError] = useState('');
  const [partnerSent, setPartnerSent] = useState(false);

  const isDarkCard = color === '#7C3AED' || color === '#2E1065' || color === '#A855F7';

  const handleStamp = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = handle.trim();
    if (cleaned.length < 2) {
      setError('Pick a nickname (at least 2 letters) for your pass!');
      return;
    }
    setError('');
    const num = 1042 + ((cleaned.length * 19) % 850);
    onSavePass({
      id: `LGTM-${num}`,
      handle: cleaned,
      city,
      power,
      color,
    });
    setStamped(true);
    soundFx.playComboClear();

    confetti({
      particleCount: 90,
      spread: 100,
      origin: { y: 0.7 },
      colors: ['#7C3AED', '#A855F7', '#C4B5FD', '#FFFFFF', '#2E1065'],
    });
  };

  const handlePartnerSubmit = (e: FormEvent) => {
    e.preventDefault();
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (company.trim().length < 2 || !emailOk) {
      setPartnerError('Please add your company name and a valid work email.');
      return;
    }
    setPartnerError('');
    setPartnerSent(true);
    soundFx.playComboClear();
    confetti({
      particleCount: 55,
      spread: 75,
      origin: { y: 0.7 },
      colors: ['#7C3AED', '#A855F7', '#C4B5FD'],
    });
  };

  return (
    <section id="partner" className="bg-[#F5F3FF] py-20 lg:py-24">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="mb-20">
          <h2 className="font-display text-[clamp(2.3rem,5vw,3.8rem)] font-extrabold tracking-[-0.03em] leading-[0.98] text-[#160A2B] mb-10">
            Where we ship &amp; who we run with
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {HUB_CARDS.map((ch, idx) => {
              const active = city === ch.city;
              const style = HUB_PURPLE_STYLES[idx % HUB_PURPLE_STYLES.length];
              const textInk = style.dark ? 'text-[#F5F3FF]' : 'text-[#160A2B]';
              const subInk = style.dark ? 'text-[#E9D5FF]/85' : 'text-[#160A2B]/85';
              const divInk = style.dark ? 'border-[#C4B5FD]/30' : 'border-[#160A2B]/25';

              return (
                <motion.button
                  key={ch.city}
                  type="button"
                  onClick={() => {
                    soundFx.playTick(680);
                    setCity(ch.city);
                    setStamped(false);
                  }}
                  whileHover={{ y: -4, rotate: active ? 0 : -1 }}
                  whileTap={{ scale: 0.98 }}
                  style={{ backgroundColor: style.bg }}
                  className={`text-left border-[3.5px] border-[#160A2B] p-5 flex flex-col justify-between gap-4 cursor-pointer transition-shadow ${textInk} ${
                    active ? 'shadow-hard-plum-lg ring-4 ring-[#7C3AED]' : 'shadow-hard-plum'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between font-mono text-xs font-semibold">
                      <span>{ch.members}</span>
                      {active && <span className="underline">ACTIVE</span>}
                    </div>
                    <h3 className="font-display text-3xl font-extrabold mt-2">
                      {ch.city}
                    </h3>
                    <p className={`text-sm font-bold mt-1 ${subInk}`}>
                      {ch.vibe}
                    </p>
                  </div>

                  <div className={`pt-3 border-t-2 text-xs font-medium ${divInk}`}>
                    <p className="font-mono font-semibold">{ch.meetDay}</p>
                    <p className="mt-1 opacity-90">{ch.perk}</p>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Bold dark-plum dual-mode pass & partner studio */}
        <div className="bg-[#160A2B] text-[#F5F3FF] border-[4px] border-[#160A2B] shadow-hard-violet p-6 sm:p-10 lg:p-12">
          <div className="inline-flex items-center gap-2 p-1.5 bg-[#F5F3FF] border-[3px] border-[#160A2B] mb-8">
            <button
              type="button"
              onClick={() => {
                soundFx.playTick(680);
                setMode('student');
              }}
              className={`px-4 py-2 text-xs sm:text-sm font-extrabold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                mode === 'student'
                  ? 'bg-[#C4B5FD] text-[#160A2B] border-2 border-[#160A2B]'
                  : 'text-[#160A2B] hover:bg-[#EDE9FE]'
              }`}
            >
              Student Builder Pass
            </button>
            <button
              type="button"
              onClick={() => {
                soundFx.playTick(680);
                setMode('company');
              }}
              className={`px-4 py-2 text-xs sm:text-sm font-extrabold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                mode === 'company'
                  ? 'bg-[#7C3AED] text-white border-2 border-[#160A2B]'
                  : 'text-[#160A2B] hover:bg-[#EDE9FE]'
              }`}
            >
              For Tech Companies
            </button>
          </div>

          {mode === 'student' ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <form onSubmit={handleStamp} className="lg:col-span-6 space-y-5">
                <div>
                  <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#F5F3FF] leading-tight">
                    Mint your club badge &amp; join the chaos.
                  </h2>
                </div>

                <div>
                  <label htmlFor="pass-handle" className="block font-mono text-xs font-semibold text-[#C4B5FD] mb-2">
                    Your handle / nickname
                  </label>
                  <input
                    id="pass-handle"
                    type="text"
                    maxLength={18}
                    value={handle}
                    onChange={(e) => {
                      setHandle(e.target.value);
                      setStamped(false);
                    }}
                    placeholder="CHAI_COMPILER"
                    className="w-full h-12 px-4 text-base font-bold bg-[#F5F3FF] text-[#160A2B] border-[3px] border-[#160A2B] focus:outline-none focus:ring-2 focus:ring-[#A855F7]"
                  />
                  {error && (
                    <p className="text-xs font-semibold text-[#C4B5FD] mt-1.5" role="alert">
                      {error}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="pass-power" className="block font-mono text-xs font-semibold text-[#C4B5FD] mb-2">
                    Select your dev superpower
                  </label>
                  <select
                    id="pass-power"
                    value={power}
                    onChange={(e) => {
                      setPower(e.target.value);
                      setStamped(false);
                    }}
                    className="w-full h-12 px-4 text-sm font-bold bg-[#F5F3FF] text-[#160A2B] border-[3px] border-[#160A2B] cursor-pointer"
                  >
                    {SUPERPOWERS.map((sp) => (
                      <option key={sp} value={sp}>
                        {sp}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <span className="block font-mono text-xs font-semibold text-[#C4B5FD] mb-2">
                    Badge shade
                  </span>
                  <div className="flex items-center gap-3">
                    {SWATCHES.map((sw) => (
                      <button
                        key={sw}
                        type="button"
                        aria-label={`Select badge color ${sw}`}
                        onClick={() => {
                          soundFx.playTick(720);
                          setColor(sw);
                          setStamped(false);
                        }}
                        style={{ backgroundColor: sw }}
                        className={`w-10 h-10 border-[3px] cursor-pointer transition-transform ${
                          color === sw
                            ? 'border-white scale-110'
                            : 'border-[#160A2B] hover:scale-105'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  className="mt-2 inline-flex items-center gap-2 px-7 py-3.5 text-base font-extrabold text-[#160A2B] bg-[#C4B5FD] hover:bg-[#E9D5FF] border-[3px] border-[#160A2B] shadow-hard-plum-sm transition-colors cursor-pointer"
                >
                  {stamped ? (
                    <>
                      <Check className="w-5 h-5" aria-hidden="true" />
                      Pass Stamped — LGTM!
                    </>
                  ) : (
                    <>
                      <Zap className="w-5 h-5 fill-current" aria-hidden="true" />
                      Stamp My Pass
                    </>
                  )}
                </button>
              </form>

              <div className="lg:col-span-6 flex items-center justify-center py-4">
                <motion.div
                  key={`${color}-${stamped}`}
                  initial={stamped ? { scale: 1.08, rotate: -6 } : false}
                  animate={{ scale: 1, rotate: 3 }}
                  whileHover={{ rotate: 0, scale: 1.03 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 18 }}
                  style={{ backgroundColor: color }}
                  className={`w-full max-w-sm border-[4px] border-[#F5F3FF] p-7 shadow-hard-purple ${
                    isDarkCard ? 'text-[#F5F3FF]' : 'text-[#160A2B]'
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-xs font-semibold pb-4 border-b-2 border-dashed border-current/40">
                    <span>LGTMCLUB.IN</span>
                    <span className="tabular-nums">{savedPass?.id || 'LGTM-1042'}</span>
                  </div>

                  <p className="font-display text-4xl font-extrabold tracking-tight leading-none mt-7 break-words">
                    {handle.trim() || 'YOUR_HANDLE'}
                  </p>

                  <p className="font-mono text-xs font-semibold mt-4 opacity-90">
                    ROLE: {power.toUpperCase()}
                  </p>

                  <div className="mt-8 pt-4 border-t-2 border-dashed border-current/40 flex items-center justify-between font-mono text-xs font-semibold">
                    <span>HUB: {city.toUpperCase()}</span>
                    <span>{stamped ? 'LGTM ✓' : 'DRAFT PR'}</span>
                  </div>
                </motion.div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5">
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#F5F3FF] leading-tight">
                  Put your API or SDK straight in builders&apos; hands.
                </h2>
                <p className="text-sm sm:text-base text-[#E9D5FF]/85 leading-relaxed mt-4">
                  Launching in India? LGTM Club designs and runs campus hackathons, AI challenges, CTFs, and hands-on workshops across Delhi NCR — giving startups real product feedback, visibility, and talent.
                </p>
                <a
                  href="mailto:hello@lgtmclub.in"
                  className="inline-flex items-center gap-2 font-mono text-sm font-semibold text-[#C4B5FD] hover:underline mt-6"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  hello@lgtmclub.in
                </a>
              </div>

              <div className="lg:col-span-7">
                {partnerSent ? (
                  <div className="bg-[#C4B5FD] text-[#160A2B] border-[4px] border-[#F5F3FF] p-8">
                    <h3 className="font-display text-3xl font-extrabold">
                      We&apos;ll reply from hello@lgtmclub.in!
                    </h3>
                    <p className="text-sm font-medium mt-3">
                      Thanks, <strong>{company}</strong>. Your inquiry for <strong>{goal}</strong> is queued locally. Drop us a direct note at <strong>hello@lgtmclub.in</strong> anytime to kick off campus dates.
                    </p>
                    <button
                      type="button"
                      onClick={() => setPartnerSent(false)}
                      className="mt-6 px-5 py-2.5 text-sm font-extrabold bg-[#160A2B] text-[#E9D5FF] cursor-pointer"
                    >
                      Send Another Brief
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handlePartnerSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="p-company" className="block font-mono text-xs font-semibold text-[#C4B5FD] mb-1.5">
                          Company / Accelerator
                        </label>
                        <input
                          id="p-company"
                          type="text"
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          placeholder="Acme AI Labs"
                          className="w-full h-12 px-4 text-sm font-bold bg-[#F5F3FF] text-[#160A2B] border-[3px] border-[#160A2B]"
                        />
                      </div>
                      <div>
                        <label htmlFor="p-email" className="block font-mono text-xs font-semibold text-[#C4B5FD] mb-1.5">
                          Work email
                        </label>
                        <input
                          id="p-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="founder@company.com"
                          className="w-full h-12 px-4 text-sm font-bold bg-[#F5F3FF] text-[#160A2B] border-[3px] border-[#160A2B]"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="p-goal" className="block font-mono text-xs font-semibold text-[#C4B5FD] mb-1.5">
                        What are we running together?
                      </label>
                      <select
                        id="p-goal"
                        value={goal}
                        onChange={(e) => setGoal(e.target.value)}
                        className="w-full h-12 px-4 text-sm font-bold bg-[#F5F3FF] text-[#160A2B] border-[3px] border-[#160A2B] cursor-pointer"
                      >
                        <option value="Campus Hackathon / Buildathon">Campus Hackathon / Buildathon</option>
                        <option value="AI Challenge & Eval Sprint">AI Challenge &amp; Eval Sprint</option>
                        <option value="Security CTF Event">Security CTF Event</option>
                        <option value="API / SDK Launch Workshop">API / SDK Launch Workshop</option>
                        <option value="Developer Hiring & Talent Pipeline">Developer Hiring &amp; Talent Pipeline</option>
                      </select>
                    </div>

                    {partnerError && (
                      <p className="text-xs font-semibold text-[#C4B5FD]" role="alert">
                        {partnerError}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="px-7 py-3.5 text-base font-extrabold text-white bg-[#7C3AED] hover:bg-[#A855F7] border-[3px] border-[#F5F3FF] shadow-hard-plum-sm transition-colors cursor-pointer"
                    >
                      Pitch Us a Program
                    </button>
                  </form>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

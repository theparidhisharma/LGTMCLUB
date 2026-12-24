import { useState } from 'react';
import { ArrowUpRight, Calendar, Check, Clock, Copy, Mail, Video } from 'lucide-react';
import { LgtmMascot } from './LgtmMascot';
import { playPopSound, unlockAudio } from './soundEffects';

const CALENDLY_URL = 'https://calendly.com/lgtm/30min';
const CONTACT_EMAIL = 'hello@lgtmclub.in';

export function PartnerContactSection() {
  const [showEmbed, setShowEmbed] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    unlockAudio();
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
    } catch {
      const el = document.createElement('input');
      el.value = CONTACT_EMAIL;
      document.body.appendChild(el);
      el.select();
      try {
        document.execCommand('copy');
      } catch {}
      document.body.removeChild(el);
    }
    playPopSound();
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section id="contact" className="bg-[#05040A] py-20 lg:py-28">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Copy Column */}
        <div className="lg:col-span-5">
          <p className="font-mono text-xs text-[#A78BFA] mb-2">Partner with LGTM</p>
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] text-white leading-[1.04]">
            Book a meet or mail us.
          </h2>
          <p className="text-sm sm:text-base text-white/60 mt-4 leading-relaxed max-w-sm">
            Grab a 30-minute slot straight on Calendly or mail us directly at{' '}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="text-[#DDD6FE] hover:text-white underline underline-offset-4 decoration-[#A78BFA]/60 transition-colors"
            >
              {CONTACT_EMAIL}
            </a>
            .
          </p>

          <div className="mt-7 space-y-2.5 text-sm text-white/65">
            <p className="flex items-center gap-2.5">
              <Clock className="w-4 h-4 text-[#A78BFA] shrink-0" aria-hidden="true" />
              30-min intro call · IST flexible
            </p>
            <p className="flex items-center gap-2.5">
              <Video className="w-4 h-4 text-[#A78BFA] shrink-0" aria-hidden="true" />
              Google Meet link sent automatically
            </p>
          </div>

          <div className="mt-7 inline-flex items-center gap-2.5 px-3.5 py-2.5 rounded-md border border-white/12 bg-white/[0.02]">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-flex items-center gap-2 font-mono text-sm text-[#DDD6FE] hover:text-white transition-colors"
            >
              <Mail className="w-4 h-4 text-[#A78BFA] shrink-0" aria-hidden="true" />
              {CONTACT_EMAIL}
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy hello@lgtmclub.in"
              className="inline-flex items-center justify-center pl-2.5 border-l border-white/15 text-white/50 hover:text-white transition-colors cursor-pointer"
            >
              {copied ? (
                <Check className="w-3.5 h-3.5 text-[#C4B5FD]" aria-hidden="true" />
              ) : (
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Right Column: Calendly 30-Min Intro Call */}
        <div className="lg:col-span-7">
          <div className="rounded-2xl border border-white/[0.12] bg-[#0D0916] p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-white/[0.08]">
              <div className="flex items-start gap-4">
                <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#7C3AED]/15 border border-[#A78BFA]/30 text-[#C4B5FD] shrink-0">
                  <Calendar className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-2xl font-bold text-white leading-tight">
                    LGTM Intro Call
                  </h3>
                  <p className="text-sm text-white/60 mt-1">
                    Scope a hackathon, AI sprint, CTF, campus workshop, or India launch plan.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <span className="font-mono text-xs text-[#C4B5FD]">30 min</span>
                <LgtmMascot size="sm" mood="happy" trackCursor bubbleSide="top" />
              </div>
            </div>

            {showEmbed ? (
              <div className="mt-6">
                <div className="rounded-xl overflow-hidden border border-white/10 bg-[#07050C] h-[460px]">
                  <iframe
                    src={`${CALENDLY_URL}?hide_gdpr_banner=1&background_color=07050c&text_color=ffffff&primary_color=7c3aed`}
                    title="Book a 30-minute meet with LGTM on Calendly"
                    className="w-full h-full border-0"
                    loading="lazy"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between text-xs text-white/50">
                  <span>Calendar not loading in preview?</span>
                  <a
                    href={CALENDLY_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#C4B5FD] hover:text-white inline-flex items-center gap-1"
                  >
                    Open Calendly
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            ) : (
              <div className="mt-6 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div className="rounded-lg border border-white/[0.08] bg-[#07050C] p-3.5">
                    <p className="font-mono text-[#A78BFA]">Step 01</p>
                    <p className="text-white font-semibold mt-1">Pick a day</p>
                    <p className="text-white/50 mt-0.5">Mon–Sat slots</p>
                  </div>
                  <div className="rounded-lg border border-white/[0.08] bg-[#07050C] p-3.5">
                    <p className="font-mono text-[#A78BFA]">Step 02</p>
                    <p className="text-white font-semibold mt-1">Share goals</p>
                    <p className="text-white/50 mt-0.5">Launch, DX, or hiring</p>
                  </div>
                  <div className="rounded-lg border border-white/[0.08] bg-[#07050C] p-3.5">
                    <p className="font-mono text-[#A78BFA]">Step 03</p>
                    <p className="text-white font-semibold mt-1">Get a plan</p>
                    <p className="text-white/50 mt-0.5">Timeline &amp; reach</p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href={CALENDLY_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-white bg-[#7C3AED] hover:bg-[#6D28D9] rounded-md transition-colors whitespace-nowrap"
                  >
                    Book on Calendly
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={() => setShowEmbed(true)}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-white/85 hover:text-[#DDD6FE] border border-white/15 hover:border-[#A78BFA]/60 rounded-md transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Show inline calendar
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

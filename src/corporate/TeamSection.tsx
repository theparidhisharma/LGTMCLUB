import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Globe, Linkedin, Mail } from 'lucide-react';
import { playPopSound, unlockAudio } from './soundEffects';

interface FounderColumn {
  id: 'paridhi' | 'nandinee';
  index: string;
  name: string;
  role: string;
  focus: string;
  bio: string;
  linkLabel: string;
  linkValue: string;
  linkUrl: string;
  linkType: 'website' | 'linkedin';
  email: string;
  accentHex: string;
  accentBarClass: string;
}

const FOUNDERS: FounderColumn[] = [
  {
    id: 'paridhi',
    index: '01',
    name: 'Paridhi Sharma',
    role: 'Co-Founder',
    focus: 'Community, storytelling & ecosystem growth',
    bio: 'Driving LGTM’s builder culture, flagship developer programs, and campus-to-company launches across Delhi NCR.',
    linkLabel: 'Website',
    linkValue: 'paridhisharma.in',
    linkUrl: 'https://paridhisharma.in',
    linkType: 'website',
    email: 'paridhi0203sharma@gmail.com',
    accentHex: '#C084FC',
    accentBarClass: 'bg-[#A855F7]',
  },
  {
    id: 'nandinee',
    index: '02',
    name: 'Nandinee',
    role: 'Co-Founder',
    focus: 'Partnerships, campuses & event execution',
    bio: 'Leading partner activations, university collaborations, and end-to-end delivery that turn briefs into packed rooms.',
    linkLabel: 'LinkedIn',
    linkValue: 'linkedin.com/in/thenandinee',
    linkUrl: 'https://www.linkedin.com/in/thenandinee/',
    linkType: 'linkedin',
    email: 'nandinee.official@gmail.com',
    accentHex: '#93C5FD',
    accentBarClass: 'bg-[#818CF8]',
  },
];

export function TeamSection() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (founder: FounderColumn) => {
    unlockAudio();
    try {
      await navigator.clipboard.writeText(founder.email);
    } catch {
      const el = document.createElement('input');
      el.value = founder.email;
      document.body.appendChild(el);
      el.select();
      try {
        document.execCommand('copy');
      } catch {}
      document.body.removeChild(el);
    }
    playPopSound();
    setCopiedId(founder.id);
    window.setTimeout(() => setCopiedId((cur) => (cur === founder.id ? null : cur)), 1800);
  };

  return (
    <section
      id="team"
      className="relative bg-[#05040A] border-b border-white/[0.08] py-20 lg:py-28"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="mb-12 lg:mb-14">
          <p className="font-mono text-xs text-[#A78BFA] mb-2">The team</p>
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] text-white leading-[1.04]">
            Meet the co-founders.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-white/[0.1] border-t border-b border-white/[0.1]">
          {FOUNDERS.map((founder, idx) => {
            const isCopied = copiedId === founder.id;

            return (
              <motion.article
                key={founder.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className={`group relative flex flex-col justify-between py-10 lg:py-12 ${
                  idx === 0 ? 'md:pr-10 lg:pr-14' : 'md:pl-10 lg:pl-14'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute top-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${founder.accentBarClass}`}
                />

                <div>
                  <p className="font-mono text-xs text-white/45 tabular-nums">
                    <span style={{ color: founder.accentHex }}>{founder.index}</span> · {founder.role}
                  </p>

                  <h3 className="font-display text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] text-white leading-[1.04] mt-3">
                    {founder.name}
                  </h3>

                  <p className="text-sm sm:text-[15px] text-white/62 leading-relaxed mt-5 max-w-md">
                    {founder.bio}
                  </p>
                </div>

                <div className="mt-9 pt-6 border-t border-white/[0.08] space-y-5">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/40 mb-1">
                      Focus
                    </p>
                    <p className="text-sm text-white/85">{founder.focus}</p>
                  </div>

                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/40 mb-1">
                      {founder.linkLabel}
                    </p>
                    <a
                      href={founder.linkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-white hover:text-[#C4B5FD] transition-colors"
                    >
                      {founder.linkType === 'linkedin' ? (
                        <Linkedin className="w-4 h-4 shrink-0" style={{ color: founder.accentHex }} aria-hidden="true" />
                      ) : (
                        <Globe className="w-4 h-4 shrink-0" style={{ color: founder.accentHex }} aria-hidden="true" />
                      )}
                      <span>{founder.linkValue}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 shrink-0 text-white/45" aria-hidden="true" />
                    </a>
                  </div>

                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/40 mb-1">
                      Email
                    </p>
                    <div className="inline-flex items-center gap-2 min-w-0">
                      <a
                        href={`mailto:${founder.email}`}
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-mono text-white/75 hover:text-white transition-colors truncate"
                      >
                        <Mail className="w-3.5 h-3.5 shrink-0 text-[#A78BFA]" aria-hidden="true" />
                        <span className="truncate">{founder.email}</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopy(founder)}
                        aria-label={`Copy ${founder.name}'s email`}
                        className="inline-flex items-center justify-center p-1 text-white/45 hover:text-white transition-colors cursor-pointer shrink-0"
                      >
                        {isCopied ? (
                          <Check className="w-3.5 h-3.5 text-[#C4B5FD]" aria-hidden="true" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

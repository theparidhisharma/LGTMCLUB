import { FormEvent, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Check, ExternalLink, Flame, Ticket, X } from 'lucide-react';
import { BuildProject, ClubEvent, HubName } from '../data/communityData';
import { SafeImage } from './SafeImage';
import { soundFx } from '../corporate/three/glUtils';

function useEscape(onClose: () => void) {
  useEffect(() => {
    const fn = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', fn);
    return () => window.removeEventListener('keydown', fn);
  }, [onClose]);
}

interface EventModalProps {
  event: ClubEvent;
  claimed: boolean;
  onToggleClaim: (id: string) => void;
  onClose: () => void;
}

export function EventModal({ event, claimed, onToggleClaim, onClose }: EventModalProps) {
  useEscape(onClose);
  const taken = event.baseTaken + (claimed ? 1 : 0);
  const left = Math.max(0, event.capacity - taken);

  const handleClaim = () => {
    if (!claimed) {
      soundFx.playComboClear();
      confetti({
        particleCount: 55,
        spread: 75,
        origin: { y: 0.6 },
        colors: ['#7C3AED', '#A855F7', '#C4B5FD', '#FFFFFF'],
      });
    } else {
      soundFx.playTick(480);
    }
    onToggleClaim(event.id);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="ev-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#160A2B]/75"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.92, opacity: 0, rotate: -1.5 }}
        animate={{ scale: 1, opacity: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 320, damping: 24 }}
        className="w-full max-w-xl max-h-[90vh] overflow-y-auto bg-[#C4B5FD] text-[#160A2B] border-[4px] border-[#160A2B] shadow-hard-plum-lg p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b-[3px] border-[#160A2B]">
          <div>
            <p className="font-mono text-xs font-semibold text-[#2E1065]">
              {event.dateShort} · {event.time} · {event.city}
            </p>
            <h2
              id="ev-modal-title"
              className="font-display text-2xl sm:text-3xl font-extrabold text-[#160A2B] leading-tight mt-1.5"
            >
              {event.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-10 h-10 bg-[#F5F3FF] border-[2.5px] border-[#160A2B] inline-flex items-center justify-center cursor-pointer shrink-0 hover:bg-[#160A2B] hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-base font-medium text-[#160A2B] leading-relaxed mt-5">
          {event.blurb}
        </p>

        <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-4 mt-5 border-y-2 border-dashed border-[#160A2B]/45 text-xs">
          <div>
            <dt className="font-mono font-semibold text-[#2E1065]/75">SPOT</dt>
            <dd className="font-bold text-[#160A2B] mt-1">{event.spot}</dd>
          </div>
          <div>
            <dt className="font-mono font-semibold text-[#2E1065]/75">HOSTS</dt>
            <dd className="font-bold text-[#160A2B] mt-1">{event.host}</dd>
          </div>
          <div>
            <dt className="font-mono font-semibold text-[#2E1065]/75">SEATS</dt>
            <dd className="font-bold font-mono tabular-nums text-[#160A2B] mt-1">
              {left} / {event.capacity} left
            </dd>
          </div>
        </dl>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-5">
          <div>
            <h3 className="font-mono text-xs font-semibold text-[#2E1065] mb-2">WHAT YOU GET</h3>
            <ul className="space-y-1.5 text-sm font-medium text-[#160A2B]">
              {event.perks.map((p) => (
                <li key={p}>• {p}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-mono text-xs font-semibold text-[#2E1065] mb-2">BRING</h3>
            <ul className="space-y-1.5 text-sm font-medium text-[#160A2B]">
              {event.bring.map((b) => (
                <li key={b}>• {b}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-7 pt-5 border-t-[3px] border-[#160A2B] flex flex-wrap items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 text-sm font-bold text-[#160A2B] cursor-pointer hover:underline"
          >
            Close
          </button>
          <button
            type="button"
            onClick={handleClaim}
            className={`inline-flex items-center gap-2 px-6 py-3 text-sm font-extrabold border-[3px] border-[#160A2B] shadow-hard-plum-sm cursor-pointer ${
              claimed
                ? 'bg-[#160A2B] text-[#E9D5FF]'
                : 'bg-[#7C3AED] text-white hover:bg-[#5B21B6]'
            }`}
          >
            {claimed ? (
              <>
                <Check className="w-4 h-4" aria-hidden="true" />
                Cancel Ticket
              </>
            ) : (
              <>
                <Ticket className="w-4 h-4" aria-hidden="true" />
                Claim Free Ticket
              </>
            )}
          </button>
        </div>
      </motion.div>
    </div>
  );
}

interface BuildModalProps {
  build: BuildProject;
  hyped: boolean;
  onToggleHype: (id: string) => void;
  onClose: () => void;
}

export function BuildModal({ build, hyped, onToggleHype, onClose }: BuildModalProps) {
  useEscape(onClose);
  const count = build.baseHype + (hyped ? 1 : 0);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="bld-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#160A2B]/75"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.92, opacity: 0, rotate: 1.5 }}
        animate={{ scale: 1, opacity: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 320, damping: 24 }}
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#F5F3FF] text-[#160A2B] border-[4px] border-[#160A2B] shadow-hard-plum-lg p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b-[3px] border-[#160A2B]">
          <div>
            <p className="font-mono text-xs font-semibold text-[#7C3AED]">
              {build.tag} · {build.city} · by {build.maker}
            </p>
            <h2
              id="bld-modal-title"
              className="font-display text-2xl sm:text-3xl font-extrabold text-[#160A2B] leading-tight mt-1"
            >
              {build.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-10 h-10 bg-[#C4B5FD] border-[2.5px] border-[#160A2B] inline-flex items-center justify-center cursor-pointer shrink-0 hover:bg-[#160A2B] hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {build.image && (
          <div className="mt-5 border-[3px] border-[#160A2B] bg-[#160A2B] overflow-hidden aspect-[16/10]">
            <SafeImage
              src={build.image}
              alt={build.imageAlt || build.title}
              fallbackLabel={build.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        <p className="text-base font-medium text-[#160A2B] leading-relaxed mt-5">
          {build.summary}
        </p>

        <div className="mt-5 p-4 bg-[#DDD6FE] border-[3px] border-[#160A2B]">
          <p className="font-mono text-xs font-semibold text-[#2E1065] mb-1">
            WHAT ACTUALLY HAPPENED
          </p>
          <p className="text-sm font-medium text-[#160A2B] leading-relaxed">
            {build.story}
          </p>
        </div>

        <div className="mt-5 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs font-semibold text-[#2E1065] mb-2">PARTS &amp; STACK</p>
            <p className="text-sm font-bold text-[#160A2B]">
              {build.stack.join(' · ')}
            </p>
          </div>

          {build.demoUrl && /^https?:\/\//i.test(build.demoUrl) && (
            <a
              href={build.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-extrabold text-[#160A2B] bg-[#C4B5FD] hover:bg-[#A855F7] hover:text-white border-[2.5px] border-[#160A2B] shadow-hard-plum-sm transition-colors whitespace-nowrap"
            >
              View Project
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          )}
        </div>

        <div className="mt-7 pt-5 border-t-[3px] border-[#160A2B] flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => {
              if (!hyped) soundFx.playKeyThock(3, true);
              else soundFx.playTick(480);
              onToggleHype(build.id);
            }}
            className={`inline-flex items-center gap-2 px-5 py-2.5 text-sm font-extrabold border-[3px] border-[#160A2B] shadow-hard-plum-sm cursor-pointer tabular-nums ${
              hyped ? 'bg-[#160A2B] text-[#E9D5FF]' : 'bg-[#7C3AED] text-white'
            }`}
          >
            <Flame className={`w-4 h-4 ${hyped ? 'fill-current' : ''}`} aria-hidden="true" />
            {hyped ? 'LGTM Stamped!' : 'Stamp LGTM'} ({count})
          </button>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-bold text-[#160A2B] hover:underline cursor-pointer"
          >
            Close
          </button>
        </div>
      </motion.div>
    </div>
  );
}

interface SubmitBuildModalProps {
  onAdd: (build: BuildProject) => void;
  onClose: () => void;
}

export function SubmitBuildModal({ onAdd, onClose }: SubmitBuildModalProps) {
  const [title, setTitle] = useState('');
  const [maker, setMaker] = useState('');
  const [city, setCity] = useState<HubName>('New Delhi');
  const [summary, setSummary] = useState('');
  const [story, setStory] = useState('');
  const [demoUrl, setDemoUrl] = useState('');
  const [error, setError] = useState('');
  useEscape(onClose);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (title.trim().length < 3 || maker.trim().length < 2 || summary.trim().length < 8) {
      setError('Give your build a title, your name, and a short summary!');
      return;
    }

    const cleanedUrl = demoUrl.trim();
    if (cleanedUrl && !/^https?:\/\//i.test(cleanedUrl)) {
      setError('Project link should start with https:// or http://');
      return;
    }

    const palette = ['#2E1065', '#C4B5FD', '#7C3AED', '#E9D5FF'];
    onAdd({
      id: `user-bld-${Date.now()}`,
      title: title.trim(),
      maker: maker.trim(),
      city,
      tag: 'Member Drop',
      frameBg: palette[Math.floor(Math.random() * palette.length)],
      summary: summary.trim(),
      story: story.trim() || 'Fresh off the workbench. Still smelling faintly of solder flux.',
      stack: ['Built by hand', city],
      baseHype: 1,
      demoUrl: cleanedUrl || undefined,
    });
    soundFx.playComboClear();
    confetti({
      particleCount: 60,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#7C3AED', '#A855F7', '#C4B5FD', '#FFFFFF'],
    });
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="sub-bld-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#160A2B]/75"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.92, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 320, damping: 24 }}
        className="w-full max-w-lg bg-[#F5F3FF] text-[#160A2B] border-[4px] border-[#160A2B] shadow-hard-plum-lg p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b-[3px] border-[#160A2B]">
          <h2 id="sub-bld-title" className="font-display text-2xl font-extrabold text-[#160A2B]">
            Post something you built
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-10 h-10 bg-[#C4B5FD] border-[2.5px] border-[#160A2B] inline-flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label htmlFor="sub-title" className="block font-mono text-xs font-semibold text-[#160A2B] mb-1">
              Build title
            </label>
            <input
              id="sub-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Banana-powered synth controller"
              className="w-full h-11 px-3 text-sm font-medium bg-white border-[2.5px] border-[#160A2B]"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="sub-maker" className="block font-mono text-xs font-semibold text-[#160A2B] mb-1">
                Your name
              </label>
              <input
                id="sub-maker"
                type="text"
                value={maker}
                onChange={(e) => setMaker(e.target.value)}
                placeholder="Arjun"
                className="w-full h-11 px-3 text-sm font-medium bg-white border-[2.5px] border-[#160A2B]"
              />
            </div>
            <div>
              <label htmlFor="sub-city" className="block font-mono text-xs font-semibold text-[#160A2B] mb-1">
                City
              </label>
              <select
                id="sub-city"
                value={city}
                onChange={(e) => setCity(e.target.value as HubName)}
                className="w-full h-11 px-3 text-sm font-bold bg-white border-[2.5px] border-[#160A2B]"
              >
                <option value="New Delhi">New Delhi</option>
                <option value="Noida">Noida</option>
                <option value="Gurugram">Gurugram</option>
                <option value="Campus Tour">Campus Tour</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="sub-sum" className="block font-mono text-xs font-semibold text-[#160A2B] mb-1">
              What does it do?
            </label>
            <textarea
              id="sub-sum"
              rows={2}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="Plays chaotic drum loops whenever someone touches a ripe banana."
              className="w-full p-3 text-sm font-medium bg-white border-[2.5px] border-[#160A2B] resize-none"
            />
          </div>

          <div>
            <label htmlFor="sub-story" className="block font-mono text-xs font-semibold text-[#160A2B] mb-1">
              Funniest bug along the way (optional)
            </label>
            <input
              id="sub-story"
              type="text"
              value={story}
              onChange={(e) => setStory(e.target.value)}
              placeholder="Accidentally triggered the fire alarm sound at 1am."
              className="w-full h-11 px-3 text-sm font-medium bg-white border-[2.5px] border-[#160A2B]"
            />
          </div>

          <div>
            <label htmlFor="sub-url" className="block font-mono text-xs font-semibold text-[#160A2B] mb-1">
              GitHub / live demo link (optional)
            </label>
            <input
              id="sub-url"
              type="url"
              value={demoUrl}
              onChange={(e) => setDemoUrl(e.target.value)}
              placeholder="https://github.com/your-team/project"
              className="w-full h-11 px-3 text-sm font-medium bg-white border-[2.5px] border-[#160A2B]"
            />
          </div>

          {error && (
            <p className="text-xs font-bold text-[#7C3AED]" role="alert">
              {error}
            </p>
          )}

          <div className="pt-3 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-bold text-[#160A2B] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 text-sm font-extrabold text-white bg-[#7C3AED] border-[3px] border-[#160A2B] shadow-hard-plum-sm cursor-pointer hover:bg-[#5B21B6]"
            >
              Throw It on the Wall
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}

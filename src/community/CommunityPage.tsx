import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { BuildProject, ClubEvent, INITIAL_BUILDS, INITIAL_EVENTS } from './data/communityData';
import { TopNav } from './components/TopNav';
import { EventsSection } from './components/EventsSection';
import { IdeaLabSection } from './components/IdeaLabSection';
import { BuildsSection } from './components/BuildsSection';
import { FloatingStickers } from './components/FloatingStickers';
import { JoinSection, StickerPass } from './components/JoinSection';
import { Footer } from './components/Footer';
import { BuildModal, EventModal } from './components/Modals';
import { LgtmWorld3D } from './corporate/LgtmWorld3D';

const STORE = {
  claimedEvents: 'lgtm_v1_claimed_events',
  hypedBuilds: 'lgtm_v1_hyped_builds',
  customBuilds: 'lgtm_v1_custom_builds',
  stickerPass: 'lgtm_v1_sticker_pass',
};

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

interface CommunityPageProps {
  onBackToCorporate: () => void;
}

export function CommunityPage({ onBackToCorporate }: CommunityPageProps) {
  const [claimedIds, setClaimedIds] = useState<string[]>(() => load(STORE.claimedEvents, []));
  const [hypedIds, setHypedIds] = useState<string[]>(() => load(STORE.hypedBuilds, []));
  const [customBuilds, setCustomBuilds] = useState<BuildProject[]>(() => load(STORE.customBuilds, []));
  const [savedPass, setSavedPass] = useState<StickerPass | null>(() => load(STORE.stickerPass, null));
  const [activeEvent, setActiveEvent] = useState<ClubEvent | null>(null);
  const [activeBuild, setActiveBuild] = useState<BuildProject | null>(null);

  useEffect(() => {
    try { localStorage.setItem(STORE.claimedEvents, JSON.stringify(claimedIds)); } catch {}
  }, [claimedIds]);
  useEffect(() => {
    try { localStorage.setItem(STORE.hypedBuilds, JSON.stringify(hypedIds)); } catch {}
  }, [hypedIds]);
  useEffect(() => {
    try { localStorage.setItem(STORE.customBuilds, JSON.stringify(customBuilds)); } catch {}
  }, [customBuilds]);
  useEffect(() => {
    try { if (savedPass) localStorage.setItem(STORE.stickerPass, JSON.stringify(savedPass)); } catch {}
  }, [savedPass]);

  const allBuilds = [...customBuilds, ...INITIAL_BUILDS];
  const toggleClaim = (id: string) => setClaimedIds((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
  const toggleHype = (id: string) => setHypedIds((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
  const addBuild = (project: BuildProject) => {
    setCustomBuilds((prev) => [project, ...prev]);
    document.getElementById('builds')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="community-view min-h-screen flex flex-col bg-[#F5F3FF] text-[#160A2B] overflow-x-hidden">
        <TopNav onPartnerClick={() => document.getElementById('partner')?.scrollIntoView({ behavior: 'smooth' })} onBackToCorporate={onBackToCorporate} />
        <main className="flex-1">
          <LgtmWorld3D onNavigateSection={(sectionId) => document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })} />
          <div className="relative">
            <FloatingStickers />
            <EventsSection events={INITIAL_EVENTS} claimedIds={claimedIds} onToggleClaim={toggleClaim} onInspectEvent={setActiveEvent} />
            <IdeaLabSection onAddIdeaToWall={addBuild} />
            <BuildsSection builds={allBuilds} hypedIds={hypedIds} onToggleHype={toggleHype} onSelectBuild={setActiveBuild} />
            <JoinSection savedPass={savedPass} onSavePass={setSavedPass} />
          </div>
        </main>
        <Footer />
        {activeEvent && <EventModal event={activeEvent} claimed={claimedIds.includes(activeEvent.id)} onToggleClaim={toggleClaim} onClose={() => setActiveEvent(null)} />}
        {activeBuild && <BuildModal build={activeBuild} hyped={hypedIds.includes(activeBuild.id)} onToggleHype={toggleHype} onClose={() => setActiveBuild(null)} />}
      </div>
    </MotionConfig>
  );
}

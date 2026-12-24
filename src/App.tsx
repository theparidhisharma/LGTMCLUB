/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import { ClubEvent, INITIAL_EVENTS } from './data/communityData';
import { EventModal } from './components/Modals';
import { CorporatePage } from './corporate/CorporatePage';
import { LoadingScreen } from './corporate/LoadingScreen';
import { CommunityPage } from './community/CommunityPage';

const CLAIMED_STORE_KEY = 'lgtm_v1_claimed_events';

type ViewMode = 'corporate' | 'community';

function loadClaimed(): string[] {
  try {
    const raw = localStorage.getItem(CLAIMED_STORE_KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

function getInitialView(): ViewMode {
  if (typeof window !== 'undefined' && window.location.hash.includes('community')) {
    return 'community';
  }
  return 'corporate';
}

export default function App() {
  const [view, setView] = useState<ViewMode>(getInitialView);
  const [showLoader, setShowLoader] = useState(true);
  const [claimedIds, setClaimedIds] = useState<string[]>(loadClaimed);
  const [activeEvent, setActiveEvent] = useState<ClubEvent | null>(null);

  const handleLoaderDone = useCallback(() => {
    setShowLoader(false);
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash;
      if (hash === '#/community' || hash.startsWith('#/community?')) setView('community');
      else if (hash === '#/' || hash === '') setView('corporate');
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(CLAIMED_STORE_KEY, JSON.stringify(claimedIds));
    } catch {}
  }, [claimedIds]);

  const navigateTo = (next: ViewMode) => {
    setView(next);
    window.location.hash = next === 'community' ? '#/community' : '#/';
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const toggleClaim = (id: string) => {
    setClaimedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {showLoader && <LoadingScreen onComplete={handleLoaderDone} />}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {view === 'corporate' ? (
          <motion.div
            key="corporate-view"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <CorporatePage
              events={INITIAL_EVENTS}
              claimedIds={claimedIds}
              onToggleClaim={toggleClaim}
              onInspectEvent={setActiveEvent}
              onOpenCommunity={() => navigateTo('community')}
            />
          </motion.div>
        ) : (
          <motion.div
            key="community-view"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <CommunityPage onBackToCorporate={() => navigateTo('corporate')} />
          </motion.div>
        )}
      </AnimatePresence>

      {activeEvent && (
        <EventModal
          event={activeEvent}
          claimed={claimedIds.includes(activeEvent.id)}
          onToggleClaim={toggleClaim}
          onClose={() => setActiveEvent(null)}
        />
      )}
    </MotionConfig>
  );
}

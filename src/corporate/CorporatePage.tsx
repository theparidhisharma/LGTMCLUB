import { ClubEvent } from '../data/communityData';
import { CorporateNav } from './CorporateNav';
import { CorporateHero } from './CorporateHero';
import { CorporateMarquee } from './CorporateMarquee';
import { EcosystemStrip } from './EcosystemStrip';
import { OfferingsSection } from './OfferingsSection';
import { UpcomingProgramsSection } from './UpcomingProgramsSection';
import { ExecutionTimeline } from './ExecutionTimeline';
import { CommunityTeaserBanner } from './CommunityTeaserBanner';
import { TeamSection } from './TeamSection';
import { FaqSection } from './FaqSection';
import { PartnerContactSection } from './PartnerContactSection';
import { CorporateFooter } from './CorporateFooter';
import { MascotGuide } from './MascotGuide';

interface CorporatePageProps {
  events: ClubEvent[];
  claimedIds: string[];
  onToggleClaim: (id: string) => void;
  onInspectEvent: (event: ClubEvent) => void;
  onOpenCommunity: () => void;
}

export function CorporatePage({
  events,
  claimedIds,
  onToggleClaim,
  onInspectEvent,
  onOpenCommunity,
}: CorporatePageProps) {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectProgram = () => {
    scrollToContact();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#05040A] text-white overflow-x-clip">
      <CorporateNav
        onOpenCommunity={onOpenCommunity}
        onScrollToContact={scrollToContact}
      />

      <main className="flex-1">
        <CorporateHero
          onOpenCommunity={onOpenCommunity}
          onScrollToContact={scrollToContact}
        />
        <CorporateMarquee />
        <UpcomingProgramsSection
          events={events}
          claimedIds={claimedIds}
          onToggleClaim={onToggleClaim}
          onInspectEvent={onInspectEvent}
        />
        <EcosystemStrip />
        <OfferingsSection onSelectProgram={handleSelectProgram} />
        <ExecutionTimeline />
        <TeamSection />
        <FaqSection onScrollToContact={scrollToContact} />
        <CommunityTeaserBanner onOpenCommunity={onOpenCommunity} />
        <PartnerContactSection />
      </main>

      <CorporateFooter onOpenCommunity={onOpenCommunity} />
      <MascotGuide />
    </div>
  );
}

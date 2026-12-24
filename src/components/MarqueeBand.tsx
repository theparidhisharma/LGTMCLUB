const ITEMS = [
  'LOOKS GOOD TO ME',
  '10,000+ STUDENT BUILDERS',
  'DELHI NCR CAMPUSES',
  'HACKATHONS & BUILDATHONS',
  'AI CHALLENGES',
  'SECURITY CTFs',
  'API & SDK SPRINTS',
  'ZERO BORING KEYNOTES',
];

export function MarqueeBand() {
  const track = [...ITEMS, ...ITEMS];

  return (
    <div className="marquee-wrap relative z-20 overflow-hidden bg-[#111111] text-[#FFE033] border-y-[3px] border-[#111111] py-3.5 select-none">
      <div className="animate-marquee-left items-center gap-8">
        {track.map((text, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-8 font-display text-lg sm:text-xl font-extrabold tracking-tight whitespace-nowrap shrink-0"
          >
            <span>{text}</span>
            <span className="text-[#FF3B30]" aria-hidden="true">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

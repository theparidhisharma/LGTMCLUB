const ITEMS = [
  "Delhi's most wanted tech community",
  '10,000+ student builders',
  'Hackathons & buildathons',
  'AI challenges',
  'Security CTFs',
  'Campus workshops',
  'API & SDK sprints',
  'New Delhi & NCR',
];

export function CorporateMarquee() {
  const track = [...ITEMS, ...ITEMS];

  return (
    <div className="marquee-wrap relative z-20 overflow-hidden bg-[#7C3AED] text-white py-3.5 select-none">
      <div className="animate-marquee-left items-center gap-10">
        {track.map((text, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-10 font-display text-sm font-semibold tracking-tight whitespace-nowrap shrink-0"
          >
            <span>{text}</span>
            <span className="text-[#DDD6FE]/75" aria-hidden="true">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}

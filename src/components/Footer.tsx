export function Footer() {
  return (
    <footer className="bg-[#111111] text-[#FFFBF0] border-t-[3px] border-[#111111] py-14">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 flex flex-col gap-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="font-mono text-xs font-semibold text-[#FFE033] mb-2">
              LOOKS GOOD TO ME · LGTMCLUB.IN
            </p>
            <a
              href="#top"
              className="font-display text-5xl sm:text-7xl font-extrabold tracking-[-0.04em] text-[#FFFBF0] hover:text-[#FFE033] transition-colors leading-none block"
            >
              LGTM Club.
            </a>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6 font-bold text-sm">
            <a href="#programs" className="hover:text-[#FFE033] underline-offset-4 hover:underline">
              Programs
            </a>
            <a href="#hack-lab" className="hover:text-[#C4FF3E] underline-offset-4 hover:underline">
              PR Lab
            </a>
            <a href="#builds" className="hover:text-[#FF4FD8] underline-offset-4 hover:underline">
              Builds
            </a>
            <a href="#partner" className="hover:text-[#FFE033] underline-offset-4 hover:underline">
              Partner
            </a>
            <a href="mailto:hello@lgtmclub.in" className="hover:text-[#C4FF3E] underline-offset-4 hover:underline">
              hello@lgtmclub.in
            </a>
          </nav>
        </div>

        <div className="pt-6 border-t-2 border-[#FFFBF0]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-mono text-xs text-[#FFFBF0]/70">
          <span>New Delhi &amp; Delhi NCR, India</span>
          <span>© 2026 LGTM Club — Shipped with chai &amp; zero merge conflicts</span>
        </div>
      </div>
    </footer>
  );
}

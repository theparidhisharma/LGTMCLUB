import { soundFx } from '../corporate/three/glUtils';

export function Footer() {
  return (
    <footer className="bg-[#160A2B] text-[#F5F3FF] border-t-[3px] border-[#160A2B] py-14">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 flex flex-col gap-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <a
              href="#top"
              onClick={() => soundFx.playTick(720)}
              className="font-display text-5xl sm:text-7xl font-extrabold tracking-[-0.04em] text-[#F5F3FF] hover:text-[#C4B5FD] transition-colors leading-none block"
            >
              LGTM Club.
            </a>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6 font-bold text-sm">
            <a href="#programs" className="hover:text-[#C4B5FD] underline-offset-4 hover:underline">
              Programs
            </a>
            <a href="#hack-lab" className="hover:text-[#C4B5FD] underline-offset-4 hover:underline">
              PR Lab
            </a>
            <a href="#builds" className="hover:text-[#C4B5FD] underline-offset-4 hover:underline">
              Builds
            </a>
            <a href="#partner" className="hover:text-[#C4B5FD] underline-offset-4 hover:underline">
              Partner
            </a>
            <a href="mailto:hello@lgtmclub.in" className="hover:text-[#C4B5FD] underline-offset-4 hover:underline">
              hello@lgtmclub.in
            </a>
          </nav>
        </div>

        <div className="pt-6 border-t-2 border-[#C4B5FD]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-mono text-xs text-[#E9D5FF]/75">
          <span>New Delhi &amp; Delhi NCR, India</span>
          <span>© 2026 LGTM Club</span>
        </div>
      </div>
    </footer>
  );
}

import { ArrowRight } from 'lucide-react';
import { STUDIO_INFO } from '../config/studioConfig';
import StudioLogo from './StudioLogo';

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-[88vh] items-center justify-center overflow-hidden bg-black pt-28 pb-20"
    >
      {/* Minimal Stage Radial Glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E50914]/14 blur-[150px]" />
      </div>

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-4 text-center sm:px-6 lg:px-8">
        <div className="animate-hero-up">
          <StudioLogo size="lg" showWordmark />
        </div>

        <p
          aria-label="1 DAY OR DAY 1 YOU DECIDE."
          className="animate-hero-up-delay-1 mt-5 mb-7 inline-flex flex-wrap items-center justify-center rounded-full border border-[#E50914]/45 bg-[#080808]/90 px-5 py-2 font-heading text-base font-bold uppercase tracking-[0.2em] shadow-[0_0_26px_rgba(229,9,20,0.22)] sm:px-7 sm:py-2.5 sm:text-xl md:text-2xl"
        >
          <span className="text-[#E50914]">1 DAY</span>
          <span className="mx-2 text-white">OR DAY 1</span>
          <span className="text-[#E50914]">YOU DECIDE</span>
          <span className="text-white">.</span>
        </p>

        <h1 className="animate-hero-up-delay-2 font-display text-5xl leading-[0.96] tracking-wider text-white sm:text-7xl md:text-8xl">
          WELCOME TO <span className="text-[#E50914]">VYT DANCE STUDIO</span>
        </h1>

        <p className="animate-hero-up-delay-2 mt-6 max-w-xl text-sm leading-relaxed text-zinc-300 sm:text-base md:text-lg">
          {STUDIO_INFO.heroIntro}
        </p>

        <div className="animate-hero-up-delay-3 mt-10">
          <a
            href="#explore-classes"
            className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#E50914] px-9 py-4 text-xs font-extrabold uppercase tracking-[0.2em] text-white red-glow transition-all duration-300 hover:scale-[1.03] hover:bg-[#ff1622]"
          >
            EXPLORE CLASSES
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
}

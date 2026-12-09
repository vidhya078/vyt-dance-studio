import { ArrowRight } from 'lucide-react';
import { STUDIO_INFO } from '../config/studioConfig';
import { PROFESSIONAL_TRAINING_STYLES } from '../data/programsData';
import { useReveal } from '../hooks/useReveal';

export default function TrainingSection() {
  const [ref, isVisible] = useReveal();

  return (
    <section
      id="professional-training"
      className="relative overflow-hidden border-t border-white/10 bg-[#050505] py-24 sm:py-28"
    >
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E50914]/10 blur-[150px]" />

      <div
        ref={ref}
        className={`relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 reveal-base ${
          isVisible ? 'reveal-visible' : ''
        }`}
      >
        <div className="rounded-3xl border border-[#E50914]/35 bg-black p-7 sm:p-12 md:p-14">
          <div className="text-center">
            <span className="inline-block rounded-full border border-[#E50914]/50 bg-[#E50914]/10 px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.26em] text-[#E50914]">
              {STUDIO_INFO.trainingSectionTitle}
            </span>

            <h2 className="font-display mt-5 text-4xl leading-none tracking-wide text-white sm:text-5xl md:text-6xl">
              {STUDIO_INFO.trainingHeading}
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-zinc-300 sm:text-base">
              {STUDIO_INFO.trainingIntro}
            </p>
          </div>

          {/* All 10 Training Styles — Clean Typography & Brand Accents */}
          <div className="mt-10 grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-5">
            {PROFESSIONAL_TRAINING_STYLES.map((style, idx) => (
              <div
                key={style.id}
                className="rounded-2xl border border-white/12 bg-[#080808] px-4 py-5 text-center transition-colors duration-300 hover:border-[#E50914]"
              >
                <span className="font-display text-base tracking-wider text-[#E50914]">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h3 className="font-display mt-1 text-xl tracking-wider text-white sm:text-2xl">
                  {style.name}
                </h3>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <a
              href="#join-now"
              className="inline-flex items-center gap-2 rounded-full bg-[#E50914] px-8 py-3.5 text-xs font-extrabold uppercase tracking-[0.18em] text-white red-glow transition hover:bg-[#ff1622]"
            >
              Enquire for Training
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useReveal } from '../hooks/useReveal';

const STUDIO_HIGHLIGHTS = [
  {
    title: 'Structured Dance Education',
    text: 'Focused training designed to build rhythm, posture, coordination, and confidence.',
  },
  {
    title: 'Group & Individual Training',
    text: 'Learn in collaborative studio batches or one-on-one sessions tailored to your goals.',
  },
  {
    title: 'Online & Offline Classes',
    text: 'Attend in person at our Nagercoil studio or join live online training sessions.',
  },
];

export default function AboutSection() {
  const [ref, isVisible] = useReveal();

  return (
    <section
      id="about"
      className="border-t border-white/10 bg-[#050505] py-20 sm:py-24"
    >
      <div
        ref={ref}
        className={`mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 reveal-base ${
          isVisible ? 'reveal-visible' : ''
        }`}
      >
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.26em] text-[#E50914]">
            About The Studio
          </span>
          <h2 className="font-display mt-3 text-4xl tracking-wide text-white sm:text-5xl">
            ABOUT VYT DANCE STUDIO
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-zinc-300 sm:text-base">
            Located in Nagercoil, <strong className="font-semibold text-white">VYT Dance Studio</strong>{' '}
            provides dedicated training across Western Dance, Bharatanatyam, Zumba, and Folk Dance
            for beginners and continuing learners, subject to batch availability.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {STUDIO_HIGHLIGHTS.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-white/10 bg-black p-6 transition-colors duration-300 hover:border-[#E50914]/60"
            >
              <h3 className="text-base font-bold tracking-tight text-white">{item.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { useEffect, useState } from 'react';
import { ArrowUpRight, UserRound, X } from 'lucide-react';
import { LEADERSHIP_PROFILES } from '../config/studioConfig';
import { useReveal } from '../hooks/useReveal';

function ProfilePhoto({ src, alt, role, slotHint }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-zinc-950 p-6 text-center">
        <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-full border border-[#E50914]/50 bg-[#E50914]/10 text-[#E50914]">
          <UserRound className="h-8 w-8" />
        </div>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-white">
          {role} Photograph
        </p>
        <p className="mt-2 text-[11px] text-zinc-400">
          Add original image at <code className="text-zinc-200">{slotHint}</code>
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
    />
  );
}

export default function FounderDirectorSection() {
  const [ref, isVisible] = useReveal();
  const [activeProfile, setActiveProfile] = useState(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveProfile(null);
    };
    if (activeProfile) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [activeProfile]);

  return (
    <section
      id="founder-director"
      className="border-t border-white/10 bg-black py-24 sm:py-28"
    >
      <div
        ref={ref}
        className={`mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 reveal-base ${
          isVisible ? 'reveal-visible' : ''
        }`}
      >
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.26em] text-[#E50914]">
            Studio Leadership
          </span>
          <h2 className="font-display mt-3 text-4xl tracking-wide text-white sm:text-5xl">
            FOUNDER &amp; <span className="text-[#E50914]">DIRECTOR</span>
          </h2>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {LEADERSHIP_PROFILES.map((person) => (
            <button
              key={person.id}
              type="button"
              onClick={() => setActiveProfile(person)}
              className="group flex flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#070707] text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#E50914] red-glow-hover focus:outline-none focus:ring-2 focus:ring-[#E50914]"
            >
              <div className="relative h-72 w-full overflow-hidden border-b border-white/10 bg-black p-3 sm:h-80">
                <ProfilePhoto
                  src={person.photoPath}
                  alt={`${person.role} ${person.name} - VYT Dance Studio`}
                  role={person.role}
                  slotHint={person.photoSlotHint}
                />
              </div>

              <div className="flex items-center justify-between p-6 sm:p-7">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E50914]">
                    {person.designation}
                  </p>
                  <h3 className="font-display mt-1 text-3xl tracking-wider text-white">
                    {person.name}
                  </h3>
                </div>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition-all duration-300 group-hover:border-[#E50914] group-hover:bg-[#E50914]">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Simple Profile Popup: Original Photograph, Name & Designation */}
      {activeProfile && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="profile-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          onClick={() => setActiveProfile(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-modal-pop relative w-full max-w-md overflow-hidden rounded-3xl border border-[#E50914]/60 bg-[#080808] shadow-[0_0_55px_rgba(229,9,20,0.3)]"
          >
            <button
              type="button"
              onClick={() => setActiveProfile(null)}
              aria-label="Close profile popup"
              className="absolute right-4 top-4 z-20 rounded-full border border-white/20 bg-black/80 p-2 text-white transition hover:border-[#E50914] hover:bg-[#E50914]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="h-72 w-full overflow-hidden border-b border-white/10 bg-black p-4 sm:h-80">
              <ProfilePhoto
                src={activeProfile.photoPath}
                alt={`${activeProfile.role} ${activeProfile.name} - VYT Dance Studio`}
                role={activeProfile.role}
                slotHint={activeProfile.photoSlotHint}
              />
            </div>

            <div className="p-7 text-center">
              <span className="inline-block rounded-full bg-[#E50914] px-3.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.22em] text-white">
                {activeProfile.role}
              </span>
              <h3
                id="profile-modal-title"
                className="font-display mt-3 text-4xl tracking-wider text-white"
              >
                {activeProfile.name}
              </h3>
              <p className="mt-1.5 text-sm font-semibold tracking-wide text-zinc-300">
                {activeProfile.designation}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                {activeProfile.summary}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

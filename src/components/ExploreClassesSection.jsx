import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, MessageCircle, X } from 'lucide-react';
import { STUDIO_INFO } from '../config/studioConfig';
import {
  CLASS_INFO_POPUPS,
  MAIN_CLASSES,
  WESTERN_STYLES,
} from '../data/programsData';
import { useReveal } from '../hooks/useReveal';

export default function ExploreClassesSection({ onEnquire }) {
  const [ref, isVisible] = useReveal();

  // Modal state: null | 'western-list' | 'western-detail' | 'bharatanatyam' | 'zumba' | 'folk-dance'
  const [modalView, setModalView] = useState(null);
  const [selectedWesternStyle, setSelectedWesternStyle] = useState(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setModalView(null);
      }
    };
    if (modalView) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [modalView]);

  const handleMainCardClick = (classId) => {
    if (classId === 'western-dance') {
      setSelectedWesternStyle(null);
      setModalView('western-list');
      return;
    }
    if (classId === 'bharatanatyam' || classId === 'zumba' || classId === 'folk-dance') {
      setModalView(classId);
    }
  };

  const handleWesternStyleClick = (style) => {
    setSelectedWesternStyle(style);
    setModalView('western-detail');
  };

  const closeAll = () => {
    setModalView(null);
    setSelectedWesternStyle(null);
  };

  const triggerEnquiry = (category, style = '') => {
    closeAll();
    if (onEnquire) {
      onEnquire({ category, style });
    }
    const target = document.getElementById('join-now');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const buildDirectWhatsappHref = (label) => {
    const text = `Hello VYT Dance Studio, I would like to enquire about ${label} classes.`;
    return `https://wa.me/${STUDIO_INFO.phones[0].whatsappNumber}?text=${encodeURIComponent(
      text
    )}`;
  };

  const activeSimpleInfo =
    modalView === 'bharatanatyam' || modalView === 'zumba' || modalView === 'folk-dance'
      ? CLASS_INFO_POPUPS[modalView]
      : null;

  return (
    <section
      id="explore-classes"
      className="border-t border-white/10 bg-black py-24 sm:py-28"
    >
      <div
        ref={ref}
        className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 reveal-base ${
          isVisible ? 'reveal-visible' : ''
        }`}
      >
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.26em] text-[#E50914]">
            Explore Classes
          </span>
          <h2 className="font-display mt-3 text-4xl tracking-wide text-white sm:text-5xl md:text-6xl">
            CHOOSE YOUR <span className="text-[#E50914]">DISCIPLINE</span>
          </h2>
          <p className="mt-4 text-sm text-zinc-400 sm:text-base">
            Select a dance category below to view styles and enquiry details.
          </p>
        </div>

        {/* FOUR Text-Based Class Cards — No Photos or Illustrations */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {MAIN_CLASSES.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleMainCardClick(item.id)}
              className="group relative flex flex-col justify-between rounded-3xl border border-white/15 bg-[#070707] p-7 text-left transition-all duration-300 hover:-translate-y-1.5 hover:border-[#E50914] hover:bg-zinc-950 red-glow-hover focus:outline-none focus:ring-2 focus:ring-[#E50914]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-display text-2xl tracking-wider text-[#E50914]">
                    0{idx + 1}
                  </span>
                  <span className="h-[2px] w-8 bg-white/15 transition-all duration-300 group-hover:w-14 group-hover:bg-[#E50914]" />
                </div>

                <h3 className="font-display mt-6 text-3xl tracking-wider text-white">
                  {item.name}
                </h3>

                <p className="mt-2.5 text-sm text-zinc-400">{item.subtitle}</p>
              </div>

              <div className="mt-9 flex items-center justify-between border-t border-white/10 pt-5">
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-white transition-colors group-hover:text-[#E50914]">
                  {item.shortLabel}
                </span>
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white transition-all duration-300 group-hover:border-[#E50914] group-hover:bg-[#E50914]">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* ============================================================
          WESTERN DANCE STYLES MODAL (9 TEXT OPTIONS IN EXACT ORDER)
         ============================================================ */}
      {modalView === 'western-list' && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="western-styles-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          onClick={closeAll}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-modal-pop relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#E50914]/60 bg-[#080808] p-6 sm:p-9 shadow-[0_0_55px_rgba(229,9,20,0.3)]"
          >
            <button
              type="button"
              onClick={closeAll}
              aria-label="Close Western Dance Styles popup"
              className="absolute right-5 top-5 rounded-full border border-white/20 p-2 text-white transition hover:border-[#E50914] hover:bg-[#E50914]"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#E50914]">
              Select A Style
            </span>
            <h3
              id="western-styles-title"
              className="font-display mt-2 text-3xl tracking-wider text-white sm:text-4xl"
            >
              WESTERN DANCE STYLES
            </h3>

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {WESTERN_STYLES.map((style, idx) => (
                <button
                  key={style.id}
                  type="button"
                  onClick={() => handleWesternStyleClick(style)}
                  className="group flex w-full items-center justify-between rounded-2xl border border-white/15 bg-black px-5 py-4 text-left transition-all duration-250 hover:border-[#E50914] hover:bg-[#E50914]/15 focus:outline-none focus:ring-2 focus:ring-[#E50914]"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="font-display text-xl tracking-wider text-[#E50914]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="font-display text-2xl tracking-wider text-white transition-colors group-hover:text-[#E50914]">
                      {style.name}
                    </span>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-zinc-400 transition-transform duration-250 group-hover:translate-x-1 group-hover:text-white" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ============================================================
          INDIVIDUAL WESTERN STYLE DESCRIPTION MODAL
         ============================================================ */}
      {modalView === 'western-detail' && selectedWesternStyle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="western-detail-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          onClick={closeAll}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-modal-pop relative w-full max-w-md rounded-3xl border border-[#E50914]/60 bg-[#080808] p-7 sm:p-8 shadow-[0_0_55px_rgba(229,9,20,0.3)]"
          >
            <button
              type="button"
              onClick={closeAll}
              aria-label="Close style description"
              className="absolute right-5 top-5 rounded-full border border-white/20 p-2 text-white transition hover:border-[#E50914] hover:bg-[#E50914]"
            >
              <X className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => setModalView('western-list')}
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-zinc-400 transition hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Western Styles
            </button>

            <h3
              id="western-detail-title"
              className="font-display mt-5 text-4xl tracking-wider text-white"
            >
              {selectedWesternStyle.name}
            </h3>

            <p className="mt-4 text-sm leading-relaxed text-zinc-300">
              {selectedWesternStyle.description}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => triggerEnquiry('Western Dance', selectedWesternStyle.name)}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#E50914] px-6 py-3 text-xs font-extrabold uppercase tracking-[0.18em] text-white transition hover:bg-[#ff1622]"
              >
                Enquire Now
                <ArrowRight className="h-4 w-4" />
              </button>

              <a
                href={buildDirectWhatsappHref(`Western Dance (${selectedWesternStyle.name})`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-5 py-3 text-xs font-bold uppercase tracking-[0.16em] text-white transition hover:border-[#E50914] hover:text-[#E50914]"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================
          BHARATANATYAM / ZUMBA / FOLK DANCE INFO POPUP
         ============================================================ */}
      {activeSimpleInfo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="simple-class-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          onClick={closeAll}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-modal-pop relative w-full max-w-md rounded-3xl border border-[#E50914]/60 bg-[#080808] p-7 sm:p-8 shadow-[0_0_55px_rgba(229,9,20,0.3)]"
          >
            <button
              type="button"
              onClick={closeAll}
              aria-label={`Close ${activeSimpleInfo.name} popup`}
              className="absolute right-5 top-5 rounded-full border border-white/20 p-2 text-white transition hover:border-[#E50914] hover:bg-[#E50914]"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#E50914]">
              Dance Class
            </span>
            <h3
              id="simple-class-title"
              className="font-display mt-2 text-4xl tracking-wider text-white"
            >
              {activeSimpleInfo.title}
            </h3>

            <p className="mt-4 text-sm leading-relaxed text-zinc-300">
              {activeSimpleInfo.description}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => triggerEnquiry(activeSimpleInfo.name)}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#E50914] px-6 py-3 text-xs font-extrabold uppercase tracking-[0.18em] text-white transition hover:bg-[#ff1622]"
              >
                Enquire Now
                <ArrowRight className="h-4 w-4" />
              </button>

              <a
                href={buildDirectWhatsappHref(activeSimpleInfo.name)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-5 py-3 text-xs font-bold uppercase tracking-[0.16em] text-white transition hover:border-[#E50914] hover:text-[#E50914]"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

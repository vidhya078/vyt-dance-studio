import { useState } from 'react';
import { X } from 'lucide-react';
import AboutSection from './components/AboutSection';
import ContactFooterSection from './components/ContactFooterSection';
import ExploreClassesSection from './components/ExploreClassesSection';
import FounderDirectorSection from './components/FounderDirectorSection';
import HeroSection from './components/HeroSection';
import InstagramIcon from './components/InstagramIcon';
import JoinNowSection from './components/JoinNowSection';
import Navbar from './components/Navbar';
import TrainingSection from './components/TrainingSection';
import { WESTERN_STYLES } from './data/programsData';

export default function App() {
  const [enquirySelection, setEnquirySelection] = useState({
    category: 'Western Dance',
    style: WESTERN_STYLES[0].name,
  });
  const [instagramNoticeOpen, setInstagramNoticeOpen] = useState(false);

  const handleEnquire = ({ category, style = '' }) => {
    setEnquirySelection({
      category,
      style: category === 'Western Dance' ? style || WESTERN_STYLES[0].name : '',
    });
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar onUnverifiedInstagram={() => setInstagramNoticeOpen(true)} />

      <main>
        <HeroSection />
        <AboutSection />
        <ExploreClassesSection onEnquire={handleEnquire} />
        <TrainingSection />
        <FounderDirectorSection />
        <JoinNowSection
          selection={enquirySelection}
          onSelectionChange={setEnquirySelection}
        />
      </main>

      <ContactFooterSection onUnverifiedInstagram={() => setInstagramNoticeOpen(true)} />

      {/* Instagram Verification Notice Modal when URL is not yet supplied */}
      {instagramNoticeOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Instagram link status"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setInstagramNoticeOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-modal-pop relative w-full max-w-md rounded-3xl border border-[#E50914]/50 bg-[#080808] p-7 text-center shadow-[0_0_50px_rgba(229,9,20,0.3)]"
          >
            <button
              type="button"
              onClick={() => setInstagramNoticeOpen(false)}
              aria-label="Close notice"
              className="absolute right-4 top-4 rounded-full border border-white/15 p-2 text-zinc-400 transition hover:border-[#E50914] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#E50914]/15 text-[#E50914]">
              <InstagramIcon className="h-6 w-6" />
            </div>
            <h3 className="font-display text-2xl tracking-wider text-white">
              OFFICIAL INSTAGRAM PENDING VERIFICATION
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              No guessed Instagram URL is set. Add the verified VYT Dance Studio Instagram URL in{' '}
              <code className="rounded bg-white/10 px-1.5 py-0.5 text-xs text-zinc-200">
                src/config/studioConfig.js
              </code>{' '}
              and this button will link directly to your official profile.
            </p>
            <button
              type="button"
              onClick={() => setInstagramNoticeOpen(false)}
              className="mt-6 rounded-full bg-[#E50914] px-6 py-2.5 text-xs font-bold uppercase tracking-[0.18em] text-white"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

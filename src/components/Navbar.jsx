import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import StudioLogo from './StudioLogo';
import SocialIcons from './SocialIcons';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Explore Classes', href: '#explore-classes' },
  { label: 'Professional Training', href: '#professional-training' },
  { label: 'Founder & Director', href: '#founder-director' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ onUnverifiedInstagram }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 28);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'border-b border-white/10 bg-black/95 py-3 backdrop-blur-xl'
          : 'bg-black/75 py-4 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <a href="#home" className="shrink-0 focus:outline-none" aria-label="VYT Dance Studio Home">
          <StudioLogo size="sm" />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-5 xl:gap-7 xl:flex" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group relative whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.12em] text-zinc-300 transition-colors hover:text-white"
            >
              {item.label}
              <span className="absolute -bottom-1.5 left-0 h-[2px] w-0 bg-[#E50914] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden shrink-0 items-center gap-3 xl:flex">
          <SocialIcons compact onUnverifiedInstagram={onUnverifiedInstagram} />
          <a
            href="#join-now"
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[#E50914] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-white transition-all duration-300 hover:bg-[#ff1824] hover:shadow-[0_0_22px_rgba(229,9,20,0.65)]"
          >
            JOIN NOW
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Mobile / Tablet Controls */}
        <div className="flex shrink-0 items-center gap-2.5 xl:hidden">
          <a
            href="#join-now"
            onClick={handleLinkClick}
            className="rounded-full bg-[#E50914] px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-white"
          >
            JOIN NOW
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="rounded-lg border border-white/15 bg-white/5 p-2 text-white transition hover:border-[#E50914]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Drawer */}
      <div
        className={`overflow-hidden border-b border-white/10 bg-black/98 backdrop-blur-xl transition-all duration-300 xl:hidden ${
          mobileOpen ? 'max-h-[480px] opacity-100' : 'max-h-0 border-b-0 opacity-0'
        }`}
      >
        <nav className="flex flex-col px-6 py-4" aria-label="Mobile Navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={handleLinkClick}
              className="border-b border-white/5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-zinc-200 transition-colors hover:text-[#E50914]"
            >
              {item.label}
            </a>
          ))}
          <div className="flex items-center justify-between pt-4">
            <SocialIcons onUnverifiedInstagram={onUnverifiedInstagram} />
            <a
              href="#join-now"
              onClick={handleLinkClick}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#E50914] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.16em] text-white"
            >
              JOIN NOW
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}

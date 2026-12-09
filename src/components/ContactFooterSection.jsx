import { ExternalLink, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { STUDIO_INFO } from '../config/studioConfig';
import { useReveal } from '../hooks/useReveal';
import StudioLogo from './StudioLogo';
import SocialIcons from './SocialIcons';

const CURRENT_YEAR = new Date().getFullYear();

export default function ContactFooterSection({ onUnverifiedInstagram }) {
  const [ref, isVisible] = useReveal();

  return (
    <>
      <section
        id="contact"
        className="border-t border-white/10 bg-black py-24 sm:py-28"
      >
        <div
          ref={ref}
          className={`mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 reveal-base ${
            isVisible ? 'reveal-visible' : ''
          }`}
        >
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.26em] text-[#E50914]">
              Get In Touch
            </span>
            <h2 className="font-display mt-3 text-4xl tracking-wide text-white sm:text-5xl">
              CONTACT <span className="text-[#E50914]">US</span>
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {/* Phone & WhatsApp */}
            <div className="rounded-3xl border border-white/12 bg-[#070707] p-7">
              <div className="flex items-center gap-2.5 text-[#E50914]">
                <Phone className="h-5 w-5" />
                <h3 className="text-xs font-extrabold uppercase tracking-[0.2em] text-white">
                  Phone &amp; WhatsApp
                </h3>
              </div>

              <div className="mt-5 space-y-4">
                {STUDIO_INFO.phones.map((phone) => (
                  <div
                    key={phone.tel}
                    className="rounded-2xl border border-white/10 bg-black p-4"
                  >
                    <a
                      href={`tel:${phone.tel}`}
                      className="block text-base font-bold text-white transition hover:text-[#E50914]"
                    >
                      {phone.display}
                    </a>
                    <div className="mt-3 flex flex-wrap items-center gap-2.5 text-xs font-semibold">
                      <a
                        href={`tel:${phone.tel}`}
                        aria-label={`Call ${phone.display}`}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-3.5 py-1.5 text-zinc-200 transition hover:border-white hover:text-white"
                      >
                        <Phone className="h-3.5 w-3.5" />
                        Call
                      </a>
                      <a
                        href={`https://wa.me/${phone.whatsappNumber}?text=${encodeURIComponent(
                          'Hello VYT Dance Studio, I would like to enquire about dance classes.'
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`WhatsApp enquiry to ${phone.display}`}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#E50914] px-3.5 py-1.5 text-white transition hover:bg-[#ff1622]"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        WhatsApp
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Email */}
            <div className="flex flex-col justify-between rounded-3xl border border-white/12 bg-[#070707] p-7">
              <div>
                <div className="flex items-center gap-2.5 text-[#E50914]">
                  <Mail className="h-5 w-5" />
                  <h3 className="text-xs font-extrabold uppercase tracking-[0.2em] text-white">
                    Email
                  </h3>
                </div>
                <a
                  href={`mailto:${STUDIO_INFO.email}`}
                  className="mt-5 inline-flex items-center gap-2 break-all text-base font-bold text-white transition hover:text-[#E50914]"
                >
                  {STUDIO_INFO.email}
                  <ExternalLink className="h-4 w-4 shrink-0 text-zinc-400" />
                </a>
                <div className="mt-4">
                  <a
                    href={`mailto:${STUDIO_INFO.email}?subject=${encodeURIComponent(
                      'Dance Class Enquiry - VYT Dance Studio'
                    )}`}
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-white transition hover:border-[#E50914] hover:bg-[#E50914]"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    Send Email
                  </a>
                </div>
              </div>

              <div className="mt-8 border-t border-white/10 pt-5">
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-zinc-400">
                  Connect Online
                </p>
                <SocialIcons onUnverifiedInstagram={onUnverifiedInstagram} />
              </div>
            </div>

            {/* Address (Clickable Google Maps) */}
            <div className="flex flex-col justify-between rounded-3xl border border-white/12 bg-[#070707] p-7">
              <div>
                <div className="flex items-center gap-2.5 text-[#E50914]">
                  <MapPin className="h-5 w-5" />
                  <h3 className="text-xs font-extrabold uppercase tracking-[0.2em] text-white">
                    Studio Address
                  </h3>
                </div>

                <a
                  href={STUDIO_INFO.address.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 block text-sm leading-relaxed text-zinc-300 transition hover:text-white"
                >
                  {STUDIO_INFO.address.lines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </a>
              </div>

              <a
                href={STUDIO_INFO.address.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex w-fit items-center gap-2 rounded-full border border-[#E50914]/60 bg-[#E50914]/15 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.16em] text-white transition hover:bg-[#E50914]"
              >
                Open Google Maps
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#050505] py-12">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <StudioLogo size="sm" />

          <nav className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-zinc-400">
            <a href="#home" className="whitespace-nowrap transition hover:text-white">
              Home
            </a>
            <a href="#about" className="whitespace-nowrap transition hover:text-white">
              About
            </a>
            <a href="#explore-classes" className="whitespace-nowrap transition hover:text-white">
              Explore Classes
            </a>
            <a href="#professional-training" className="whitespace-nowrap transition hover:text-white">
              Professional Training
            </a>
            <a href="#founder-director" className="whitespace-nowrap transition hover:text-white">
              Founder &amp; Director
            </a>
            <a href="#contact" className="whitespace-nowrap transition hover:text-white">
              Contact
            </a>
          </nav>

          <div className="shrink-0">
            <SocialIcons compact onUnverifiedInstagram={onUnverifiedInstagram} />
          </div>
        </div>

        <div className="mx-auto mt-8 max-w-6xl border-t border-white/10 px-4 pt-6 text-center text-xs text-zinc-500 sm:px-6 lg:px-8">
          © {CURRENT_YEAR} VYT Dance Studio, Nagercoil. All rights reserved.
        </div>
      </footer>
    </>
  );
}

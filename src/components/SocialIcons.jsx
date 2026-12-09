import { Mail, MessageCircle } from 'lucide-react';
import { STUDIO_INFO } from '../config/studioConfig';
import InstagramIcon from './InstagramIcon';

export default function SocialIcons({ onUnverifiedInstagram, compact = false }) {
  const iconSize = compact ? 'h-4 w-4' : 'h-4 w-4 sm:h-5 sm:w-5';
  const btnPadding = compact ? 'p-2' : 'p-2.5';
  const primaryWhatsapp = STUDIO_INFO.phones[0].whatsappNumber;
  const hasInstagram = Boolean(STUDIO_INFO.social.instagramUrl);

  const handleInstagramClick = (e) => {
    if (!hasInstagram) {
      e.preventDefault();
      if (onUnverifiedInstagram) {
        onUnverifiedInstagram();
      }
    }
  };

  return (
    <div className="flex items-center gap-2">
      <a
        href={hasInstagram ? STUDIO_INFO.social.instagramUrl : '#instagram-pending'}
        target={hasInstagram ? '_blank' : undefined}
        rel={hasInstagram ? 'noopener noreferrer' : undefined}
        onClick={handleInstagramClick}
        aria-label="VYT Dance Studio Official Instagram"
        title={
          hasInstagram
            ? `Open Instagram (${STUDIO_INFO.social.instagramHandle || 'Official Account'})`
            : 'Official Instagram URL pending verification'
        }
        className={`${btnPadding} rounded-full border border-white/15 bg-white/5 text-white transition-all duration-300 hover:border-[#E50914] hover:bg-[#E50914] hover:shadow-[0_0_18px_rgba(229,9,20,0.65)]`}
      >
        <InstagramIcon className={iconSize} />
      </a>

      <a
        href={`https://wa.me/${primaryWhatsapp}?text=${encodeURIComponent(
          'Hello VYT Dance Studio, I would like to enquire about dance classes.'
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Enquire on WhatsApp"
        title={`WhatsApp ${STUDIO_INFO.phones[0].display}`}
        className={`${btnPadding} rounded-full border border-white/15 bg-white/5 text-white transition-all duration-300 hover:border-[#E50914] hover:bg-[#E50914] hover:shadow-[0_0_18px_rgba(229,9,20,0.65)]`}
      >
        <MessageCircle className={iconSize} />
      </a>

      <a
        href={`mailto:${STUDIO_INFO.email}`}
        aria-label="Email VYT Dance Studio"
        title={`Email ${STUDIO_INFO.email}`}
        className={`${btnPadding} rounded-full border border-white/15 bg-white/5 text-white transition-all duration-300 hover:border-[#E50914] hover:bg-[#E50914] hover:shadow-[0_0_18px_rgba(229,9,20,0.65)]`}
      >
        <Mail className={iconSize} />
      </a>
    </div>
  );
}

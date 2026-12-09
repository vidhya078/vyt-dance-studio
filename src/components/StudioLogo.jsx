import { useState } from 'react';
import { STUDIO_INFO } from '../config/studioConfig';

/**
 * Displays the original VYT Dance Studio logo without distorting its proportions.
 * Shows a clean branded badge if the original image file has not been placed yet.
 */
export default function StudioLogo({
  size = 'md',
  showWordmark = true,
  className = '',
}) {
  const [imgError, setImgError] = useState(false);

  const sizeClasses = {
    sm: 'h-11 w-auto max-w-[140px]',
    md: 'h-14 w-auto max-w-[170px]',
    lg: 'h-28 sm:h-36 w-auto max-w-[280px]',
  };

  return (
    <div className={`inline-flex shrink-0 items-center gap-2.5 ${className}`}>
      {!imgError ? (
        <img
          src={STUDIO_INFO.assets.logo}
          alt="VYT Dance Studio Official Logo"
          onError={() => setImgError(true)}
          className={`${sizeClasses[size] || sizeClasses.md} object-contain select-none`}
        />
      ) : (
        <div
          className={`inline-flex items-center justify-center rounded-lg border border-[#E50914]/60 bg-black/90 px-3 py-1.5 shadow-[0_0_20px_rgba(229,9,20,0.3)] ${
            size === 'lg' ? 'px-5 py-2.5' : ''
          }`}
          title="Drop original logo at public/assets/logo/vyt-logo.png"
        >
          <span
            className={`font-display tracking-widest text-white ${
              size === 'lg' ? 'text-4xl sm:text-5xl' : 'text-xl'
            }`}
          >
            V<span className="text-[#E50914]">Y</span>T
          </span>
        </div>
      )}

      {showWordmark && (
        <div className="flex flex-col leading-none">
          <span
            className={`font-display whitespace-nowrap tracking-[0.1em] text-white ${
              size === 'lg' ? 'text-2xl sm:text-3xl' : 'text-base sm:text-lg'
            }`}
          >
            VYT <span className="text-[#E50914]">DANCE STUDIO</span>
          </span>
          <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-400">
            Nagercoil
          </span>
        </div>
      )}
    </div>
  );
}

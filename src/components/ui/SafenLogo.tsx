import { memo, useState } from 'react';
import { siteConfig } from '../../config/siteConfig';

interface SafenLogoProps {
  showTagline?: boolean;
  size?: 'sm' | 'md';
}

export const SafenLogo = memo(function SafenLogo({
  showTagline = true,
  size = 'md',
}: SafenLogoProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const iconSize = size === 'sm' ? 'h-8 w-8' : 'h-9 w-9';

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span
        className={`relative flex ${iconSize} shrink-0 items-center justify-center overflow-hidden rounded-full bg-white shadow-sm ring-1 ring-white/30`}
      >
        {!imgFailed ? (
          <img
            src={siteConfig.media.brandLogo}
            alt="SAFEN logo"
            width={36}
            height={36}
            decoding="async"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-contain"
          />
        ) : (
          <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className="h-6 w-6">
            <path
              d="M27.5 11.4A12 12 0 1 0 18 30c3.9 0 7.4-1.9 9.6-4.8"
              stroke="#0A2463"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
            <path
              d="M14.2 12.2c1.4-.9 3.6-.8 5.2-.1 1.6.7 3.7.4 4.5 1.8.8 1.5-.3 3.3-1.4 4.4-1.2 1.1-1.9 2.9-3.7 2.8-1.8-.1-2.5-1.9-3.9-2.7-1.4-.8-2.3-2.3-1.9-3.9.2-.9.5-1.7 1.2-2.3Z"
              fill="#107C41"
            />
          </svg>
        )}
      </span>

      <span className="flex flex-col leading-none">
        <span className="font-display text-base font-extrabold tracking-tight text-white sm:text-lg">
          {siteConfig.brandName}
        </span>
        {showTagline && (
          <span className="mt-0.5 hidden text-[10px] font-medium tracking-wide text-safen-mint/90 sm:block">
            {siteConfig.tagline}
          </span>
        )}
      </span>
    </span>
  );
});

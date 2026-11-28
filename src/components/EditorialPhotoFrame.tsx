import { useState, useEffect } from 'react';
import { PhotoSlotId } from '../data/portfolioData';

interface EditorialPhotoFrameProps {
  slotId: PhotoSlotId;
  src?: string;
  alt: string;
  captionTitle: string;
  captionSubtitle: string;
  theme?: 'navy' | 'ivory' | 'gold';
  className?: string;
  imgClassName?: string;
}

export default function EditorialPhotoFrame({
  slotId,
  src,
  alt,
  captionTitle,
  captionSubtitle,
  theme = 'ivory',
  className = '',
  imgClassName = '',
}: EditorialPhotoFrameProps) {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setHasError(false);
    setIsLoaded(false);
  }, [src]);

  const showImage = Boolean(src) && !hasError;

  const surfaceStyles =
    theme === 'navy'
      ? 'bg-[#101D30] text-[#F7F5F0] border-[#C5A46D]/25'
      : theme === 'gold'
        ? 'bg-[#EFE6D5] text-[#14243A] border-[#14243A]/15'
        : 'bg-[#ECE7DD] text-[#14243A] border-[#14243A]/12';

  const strokeColor =
    theme === 'navy' ? '#C5A46D' : theme === 'gold' ? '#14243A' : '#14243A';

  return (
    <div
      className={`relative overflow-hidden border ${surfaceStyles} ${className}`}
    >
      {/* Editorial Fallback Composition (Shown when real photo is not yet placed) */}
      <div
        className={`absolute inset-0 flex flex-col justify-between p-6 transition-opacity duration-300 ${
          showImage && isLoaded ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
        aria-hidden={showImage && isLoaded}
      >
        {/* Top corner registration marks */}
        <div className="flex items-start justify-between text-[11px] tracking-[0.16em] uppercase opacity-65">
          <span>{captionSubtitle}</span>
          <span className="tabular-nums">Frame {slotId === 'hero-portrait' ? '00' : slotId.slice(-2)}</span>
        </div>

        {/* Center Bespoke Architectural / MICE Artwork */}
        <div className="relative my-auto flex items-center justify-center py-4">
          {slotId === 'hero-portrait' && (
            <svg
              viewBox="0 0 260 320"
              className="h-56 w-48 sm:h-64 sm:w-52"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <circle
                cx="130"
                cy="155"
                r="96"
                stroke={strokeColor}
                strokeOpacity="0.24"
                strokeDasharray="4 6"
              />
              <circle
                cx="130"
                cy="155"
                r="72"
                stroke="#C5A46D"
                strokeOpacity="0.55"
              />
              <path
                d="M130 34V276M32 155H228"
                stroke={strokeColor}
                strokeOpacity="0.16"
              />
              <rect
                x="56"
                y="46"
                width="148"
                height="218"
                rx="74"
                stroke={strokeColor}
                strokeOpacity="0.35"
              />
              <text
                x="130"
                y="168"
                textAnchor="middle"
                fill="#C5A46D"
                style={{ fontFamily: '"Cormorant Garamond", serif', fontSize: '46px', fontStyle: 'italic', fontWeight: 600 }}
              >
                FA
              </text>
            </svg>
          )}

          {slotId === 'about-event' && (
            <svg
              viewBox="0 0 320 220"
              className="h-40 w-full max-w-[260px]"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <rect x="28" y="30" width="264" height="160" stroke={strokeColor} strokeOpacity="0.25" />
              <rect x="64" y="54" width="192" height="52" stroke="#C5A46D" strokeWidth="1.25" />
              <circle cx="160" cy="144" r="24" stroke={strokeColor} strokeOpacity="0.4" />
              <circle cx="96" cy="144" r="14" stroke="#C5A46D" strokeOpacity="0.7" />
              <circle cx="224" cy="144" r="14" stroke="#C5A46D" strokeOpacity="0.7" />
              <path d="M64 106L160 144L256 106" stroke={strokeColor} strokeOpacity="0.22" strokeDasharray="3 4" />
            </svg>
          )}

          {slotId === 'project-01' && (
            <svg
              viewBox="0 0 360 220"
              className="h-44 w-full max-w-[300px]"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path d="M40 175C40 112 102 68 180 68C258 68 320 112 320 175" stroke="#C5A46D" strokeOpacity="0.65" />
              <path d="M76 175C76 130 122 98 180 98C238 98 284 130 284 175" stroke={strokeColor} strokeOpacity="0.28" />
              <path d="M116 175C116 146 144 126 180 126C216 126 244 146 244 175" stroke="#C5A46D" strokeOpacity="0.45" />
              <rect x="148" y="42" width="64" height="18" stroke={strokeColor} strokeOpacity="0.4" />
              <line x1="24" y1="175" x2="336" y2="175" stroke={strokeColor} strokeOpacity="0.35" />
            </svg>
          )}

          {slotId === 'project-02' && (
            <svg
              viewBox="0 0 320 220"
              className="h-40 w-full max-w-[260px]"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <rect x="34" y="34" width="252" height="152" stroke={strokeColor} strokeOpacity="0.28" />
              <line x1="160" y1="34" x2="160" y2="186" stroke="#C5A46D" strokeOpacity="0.7" />
              <circle cx="160" cy="110" r="34" stroke={strokeColor} strokeOpacity="0.35" />
              <circle cx="160" cy="110" r="10" stroke="#C5A46D" strokeWidth="1.4" />
              <rect x="34" y="72" width="38" height="76" stroke={strokeColor} strokeOpacity="0.22" />
              <rect x="248" y="72" width="38" height="76" stroke={strokeColor} strokeOpacity="0.22" />
            </svg>
          )}

          {slotId === 'project-03' && (
            <svg
              viewBox="0 0 340 220"
              className="h-44 w-full max-w-[280px]"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path d="M90 24L170 184L250 24" stroke="#C5A46D" strokeOpacity="0.75" />
              <path d="M40 44L170 184L300 44" stroke={strokeColor} strokeOpacity="0.25" />
              <circle cx="170" cy="110" r="46" stroke={strokeColor} strokeOpacity="0.3" strokeDasharray="3 5" />
              <circle cx="170" cy="110" r="18" stroke="#C5A46D" strokeWidth="1.5" />
              <line x1="46" y1="184" x2="294" y2="184" stroke={strokeColor} strokeOpacity="0.4" />
            </svg>
          )}

          {slotId === 'project-04' && (
            <svg
              viewBox="0 0 300 200"
              className="h-36 w-full max-w-[240px]"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <circle cx="150" cy="100" r="64" stroke={strokeColor} strokeOpacity="0.25" />
              <circle cx="150" cy="100" r="42" stroke="#C5A46D" strokeOpacity="0.7" />
              <path d="M72 100H228M150 22V178" stroke={strokeColor} strokeOpacity="0.2" />
              <rect x="122" y="72" width="56" height="56" stroke={strokeColor} strokeOpacity="0.35" />
            </svg>
          )}
        </div>

        {/* Bottom Caption */}
        <div className="flex items-end justify-between gap-4 border-t border-current/12 pt-3">
          <div>
            <p className="font-editorial text-lg font-semibold leading-tight">{captionTitle}</p>
            <p className="mt-0.5 text-xs opacity-65">Documentation Photo Frame</p>
          </div>
          <span className="h-2 w-2 rotate-45 border border-[#C5A46D] shrink-0 mb-1" aria-hidden="true" />
        </div>
      </div>

      {/* Real Image Layer (when provided and loaded) */}
      {showImage && (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onLoad={() => setIsLoaded(true)}
          onError={() => setHasError(true)}
          className={`relative z-10 h-full w-full object-cover transition-all duration-500 ${
            isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-[1.02]'
          } ${imgClassName}`}
        />
      )}
    </div>
  );
}

import { useState } from 'react';
import { KG_LOGO_URL } from '../data/heritageCatalog';
import type { OrnamentCategory } from '../types/ornament';

interface OrnamentImageProps {
  src: string;
  alt: string;
  category: OrnamentCategory;
  purity: string;
  className?: string;
}

const CATEGORY_GRADIENTS: Record<OrnamentCategory, string> = {
  gold: 'from-[#FBF6EB] via-[#F2E5C7] to-[#E6D0A1]',
  silver: 'from-[#F6F4F3] via-[#EBE7E6] to-[#DFD8D9]',
  diamond: 'from-[#F6F8FB] via-[#EAEFF6] to-[#DCE3EE]',
  platinum: 'from-[#F4F5F7] via-[#E6E8EC] to-[#D6DAE1]',
};

export function OrnamentImage({
  src,
  alt,
  category,
  purity,
  className = '',
}: OrnamentImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`w-full h-full bg-gradient-to-br ${CATEGORY_GRADIENTS[category]} flex flex-col items-center justify-center p-6 text-center select-none ${className}`}
      >
        <div className="w-16 h-16 rounded-full border border-light-primary/40 p-1 bg-light-surface-container-lowest/80 mb-3">
          <div className="w-full h-full rounded-full overflow-hidden bg-brand-maroon">
            <img
              src={KG_LOGO_URL}
              alt=""
              aria-hidden="true"
              className="w-full h-full object-cover scale-[1.4]"
            />
          </div>
        </div>
        <span className="font-cormorant-garamond text-base italic text-light-primary font-medium">
          {alt}
        </span>
        <span className="font-label text-[10px] uppercase tracking-[1.4px] text-light-on-surface-variant mt-1">
          {purity}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03] ${className}`}
    />
  );
}

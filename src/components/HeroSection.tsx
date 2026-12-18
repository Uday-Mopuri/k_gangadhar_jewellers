import { ChevronDown, Gem, MessageCircle, Sparkles } from 'lucide-react';
import { buildWhatsAppEnquiryUrl, KG_LOGO_URL } from '../data/heritageCatalog';
import type { Translations } from '../i18n/translations';

interface HeroSectionProps {
  t: Translations;
}

export function HeroSection({ t }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden border-b border-light-outline-variant/50 px-5 pt-7 pb-8 sm:py-16 sm:px-6">
      <div className="max-w-3xl mx-auto flex flex-col items-center text-center gap-4 sm:gap-6">
        {/* Location Eyebrow */}
        <div className="flex items-center gap-3 sm:gap-4">
          <span className="w-7 sm:w-10 h-px bg-antique-gold/50 sm:bg-light-outline-variant" />
          <span className="font-label text-[10px] sm:text-[11px] leading-[14px] sm:leading-[16px] font-medium text-light-on-surface-variant uppercase tracking-[1.8px] sm:tracking-widest inline-flex items-center gap-1.5">
            <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-antique-gold sm:text-light-primary" aria-hidden="true" />
            {t.locationEyebrow}
            <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-antique-gold sm:text-light-primary" aria-hidden="true" />
          </span>
          <span className="w-7 sm:w-10 h-px bg-antique-gold/50 sm:bg-light-outline-variant" />
        </div>

        {/* Centered Brand Logo Crest */}
        <div className="relative flex items-center justify-center p-1 sm:p-2 max-w-[280px] mx-auto">
          <div className="w-28 h-28 sm:w-40 sm:h-40 md:w-44 md:h-44 rounded-full border border-antique-gold/75 sm:border-2 sm:border-light-primary/60 p-1.5 bg-light-surface-container-lowest shadow-xs">
            <div className="w-full h-full rounded-full overflow-hidden bg-brand-maroon">
              <img
                src={KG_LOGO_URL}
                alt="K. Gangadhar Jewellers Brand Crest"
                className="w-full h-full object-cover scale-[1.36]"
              />
            </div>
          </div>
        </div>

        {/* Brand Title & Heritage Line */}
        <div className="flex flex-col items-center gap-1.5 sm:gap-2">
          <h1 className="font-display text-[26px] leading-[32px] sm:text-[34px] sm:leading-[40px] md:text-[52px] md:leading-[60px] tracking-[-0.4px] font-medium text-light-primary italic text-balance">
            {t.brandName}
          </h1>

          <p className="font-label text-[10px] sm:text-[11px] leading-[14px] sm:leading-[16px] font-medium text-light-on-surface-variant uppercase tracking-[1.8px] sm:tracking-widest">
            {t.establishedLine}
          </p>
        </div>

        <div className="w-20 sm:w-24 h-px bg-antique-gold/60 sm:bg-light-primary/40" />

        {/* Tagline & Description */}
        <div className="flex flex-col items-center gap-2.5 sm:gap-4 max-w-xs sm:max-w-xl">
          <p className="font-headline text-[19px] leading-[24px] sm:text-[26px] sm:leading-[32px] font-medium text-light-on-surface italic">
            {t.tagline}
          </p>
          <p className="font-body text-[13px] leading-[20px] sm:text-[15px] sm:leading-[24px] tracking-[0.1px] text-light-on-surface-variant text-pretty">
            {t.heroDescription}
          </p>
        </div>

        {/* Hero Actions */}
        <div className="flex flex-col sm:flex-row w-full sm:w-auto max-w-xs sm:max-w-none items-stretch sm:items-center justify-center gap-2.5 sm:gap-4 pt-1">
          <a
            href="#collections"
            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto min-h-[42px] sm:min-h-[44px] px-5 py-2.5 sm:px-6 sm:py-3 rounded-sm bg-light-primary text-light-on-primary uppercase tracking-widest hover:bg-light-primary-container transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-light-primary"
          >
            <Gem className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
            <span className="font-label text-[11px] sm:text-[13px] leading-[16px] sm:leading-[18px] tracking-[1.4px] sm:tracking-[1.5px] uppercase">
              {t.exploreCollections}
            </span>
          </a>

          <a
            href={buildWhatsAppEnquiryUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto min-h-[42px] sm:min-h-[44px] px-5 py-2.5 sm:px-6 sm:py-3 rounded-sm border border-antique-gold/50 sm:border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface uppercase tracking-widest hover:border-light-primary hover:text-light-primary transition-colors duration-150"
          >
            <MessageCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-light-whatsapp sm:text-current" aria-hidden="true" />
            <span className="font-label text-[11px] sm:text-[13px] leading-[16px] sm:leading-[18px] tracking-[1.4px] sm:tracking-[1.5px] uppercase">
              {t.chatWhatsApp}
            </span>
          </a>
        </div>

        {/* Trust Badge */}
        <div className="pt-1 sm:pt-2 flex flex-col items-center gap-2.5 sm:gap-4">
          <span className="font-label text-[10px] sm:text-[11px] leading-[14px] sm:leading-[16px] font-medium text-light-on-surface-variant uppercase tracking-[1.5px] sm:tracking-widest border border-antique-gold/40 sm:border-light-outline-variant/80 px-3.5 py-1 sm:px-4 sm:py-1.5 rounded-sm bg-light-surface-container-lowest">
            {t.trustedSince}
          </span>
          <a
            href="#collections"
            aria-label="Scroll to collections"
            className="text-light-on-surface-variant hover:text-light-primary transition-colors duration-150"
          >
            <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

import { ArrowRight } from 'lucide-react';
import type { Translations } from '../i18n/translations';
import type { OrnamentCategory } from '../types/ornament';

interface CollectionsSectionProps {
  counts: Record<OrnamentCategory, number>;
  onSelectCategory: (category: OrnamentCategory) => void;
  t: Translations;
}

export function CollectionsSection({
  counts,
  onSelectCategory,
  t,
}: CollectionsSectionProps) {
  const cards: {
    key: OrnamentCategory;
    eyebrow: string;
    title: string;
    subtitle: string;
    count: number;
  }[] = [
    {
      key: 'gold',
      eyebrow: t.collection01,
      title: t.goldTitle,
      subtitle: t.goldSubtitle,
      count: counts.gold,
    },
    {
      key: 'silver',
      eyebrow: t.collection02,
      title: t.silverTitle,
      subtitle: t.silverSubtitle,
      count: counts.silver,
    },
    {
      key: 'diamond',
      eyebrow: t.collection03,
      title: t.diamondTitle,
      subtitle: t.diamondSubtitle,
      count: counts.diamond,
    },
    {
      key: 'platinum',
      eyebrow: t.collection04,
      title: t.platinumTitle,
      subtitle: t.platinumSubtitle,
      count: counts.platinum,
    },
  ];

  const handleJump = (category: OrnamentCategory) => {
    onSelectCategory(category);
    const catalogEl = document.getElementById('catalog');
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="collections"
      className="py-8 px-4 sm:py-16 sm:px-6 border-b border-light-outline-variant/50 scroll-mt-13 sm:scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto flex flex-col gap-5 sm:gap-8">
        <div className="flex flex-col items-center text-center gap-1.5 sm:gap-2">
          <span className="font-label text-[10px] sm:text-[11px] leading-[14px] sm:leading-[16px] font-medium text-light-on-surface-variant uppercase tracking-[1.8px] sm:tracking-widest">
            {t.houseEyebrow}
          </span>
          <h2 className="font-headline text-[24px] leading-[30px] md:text-[36px] md:leading-[44px] font-medium text-light-primary italic">
            {t.ourCollections}
          </h2>
          <div className="w-14 sm:w-16 h-px bg-antique-gold/60 sm:bg-light-primary/40" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5 items-stretch">
          {cards.map((card) => (
            <button
              key={card.key}
              type="button"
              onClick={() => handleJump(card.key)}
              className="group text-left flex flex-col justify-between p-4 sm:p-6 rounded-sm border border-antique-gold/40 sm:border-light-outline-variant bg-light-surface-container-lowest hover:border-light-primary hover:-translate-y-0.5 hover:shadow-sm transition-all duration-150 ease-out gap-4 sm:gap-8 h-full cursor-pointer"
            >
              <header className="flex flex-col gap-1 sm:gap-1.5">
                <span className="font-label text-[10px] sm:text-[11px] leading-[14px] sm:leading-[16px] font-medium text-light-primary uppercase tracking-[1.4px] sm:tracking-[1.2px]">
                  {card.eyebrow}
                </span>
                <h3 className="font-headline text-[20px] leading-[26px] sm:text-[26px] sm:leading-[32px] font-medium text-light-on-surface">
                  {card.title}
                </h3>
                <p className="font-body text-[12px] leading-[18px] sm:text-[13px] sm:leading-[20px] tracking-[0.15px] text-light-on-surface-variant">
                  {card.subtitle}
                </p>
              </header>

              <div className="flex items-center justify-between pt-3 sm:pt-4 border-t border-light-outline-variant/50 w-full">
                <span className="font-label text-[10px] sm:text-[11px] leading-[14px] sm:leading-[16px] font-medium text-light-on-surface-variant uppercase tracking-[1.2px] tabular-nums">
                  {t.piecesLabel(card.count)}
                </span>
                <span className="font-label text-[11px] sm:text-[13px] leading-[16px] sm:leading-[18px] tracking-[1.4px] sm:tracking-[1.5px] text-light-primary uppercase inline-flex items-center gap-1.5 group-hover:translate-x-0.5 transition-transform">
                  {t.viewAction}
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

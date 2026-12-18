import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  X,
} from 'lucide-react';
import { buildWhatsAppEnquiryUrl } from '../data/heritageCatalog';
import type { Translations } from '../i18n/translations';
import type { Ornament } from '../types/ornament';
import { getOrnamentGallery } from '../utils/validation';
import { OrnamentImage } from './OrnamentImage';

interface OrnamentDetailModalProps {
  ornament: Ornament | null;
  cartQuantity: number;
  onAddToCart: (ornament: Ornament) => void;
  onUpdateCartQuantity: (ornamentId: string, delta: number) => void;
  onOpenCart: () => void;
  onClose: () => void;
  t: Translations;
}

export function OrnamentDetailModal({
  ornament,
  cartQuantity,
  onAddToCart,
  onUpdateCartQuantity,
  onOpenCart,
  onClose,
  t,
}: OrnamentDetailModalProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const stripRef = useRef<HTMLDivElement | null>(null);

  const gallery = useMemo(() => (ornament ? getOrnamentGallery(ornament) : []), [ornament]);
  const hasMultiple = gallery.length > 1;

  useEffect(() => {
    setActiveIndex(0);
    if (stripRef.current) {
      stripRef.current.scrollTo({ left: 0 });
    }
  }, [ornament?.id]);

  const scrollToIndex = useCallback(
    (index: number) => {
      if (gallery.length === 0) return;
      const clamped = Math.max(0, Math.min(gallery.length - 1, index));
      setActiveIndex(clamped);
      const container = stripRef.current;
      if (container) {
        container.scrollTo({
          left: clamped * container.clientWidth,
          behavior: 'smooth',
        });
      }
    },
    [gallery.length]
  );

  useEffect(() => {
    if (!ornament) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (hasMultiple && event.key === 'ArrowRight') {
        scrollToIndex(activeIndex + 1);
      } else if (hasMultiple && event.key === 'ArrowLeft') {
        scrollToIndex(activeIndex - 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [ornament, onClose, hasMultiple, activeIndex, scrollToIndex]);

  const handleStripScroll = () => {
    const container = stripRef.current;
    if (!container || container.clientWidth === 0) return;
    const nextIdx = Math.round(container.scrollLeft / container.clientWidth);
    if (nextIdx !== activeIndex && nextIdx >= 0 && nextIdx < gallery.length) {
      setActiveIndex(nextIdx);
    }
  };

  if (!ornament) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-light-on-surface/55 backdrop-blur-[2px] flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ornament-detail-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl bg-light-surface-container-lowest border-t sm:border border-light-outline-variant rounded-t-2xl sm:rounded-sm overflow-y-auto md:overflow-hidden shadow-xl flex flex-col md:grid md:grid-cols-12 max-h-[90dvh] sm:max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mobile Bottom-Sheet Drag Handle Bar */}
        <div className="sm:hidden sticky top-0 z-30 bg-light-surface-container-lowest pt-2.5 pb-1.5 flex items-center justify-center border-b border-light-outline-variant/40 shrink-0">
          <div className="w-10 h-1 rounded-full bg-light-outline-variant" aria-hidden="true" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close details"
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-light-on-surface-variant hover:text-light-primary transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Sideways Horizontal Photo Gallery */}
        <div className="md:col-span-7 bg-light-surface-container flex flex-col justify-between shrink-0 md:shrink">
          <div className="relative flex-1 min-h-[250px] sm:min-h-[280px] md:min-h-[340px] overflow-hidden">
            {gallery.length > 0 ? (
              <div
                ref={stripRef}
                onScroll={handleStripScroll}
                className="flex w-full h-full overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar"
              >
                {gallery.map((src, idx) => (
                  <div
                    key={`${idx}-${src.slice(0, 24)}`}
                    className="w-full h-full shrink-0 snap-center aspect-[4/3] md:aspect-auto"
                  >
                    <OrnamentImage
                      src={src}
                      alt={`${ornament.name} — view ${idx + 1}`}
                      category={ornament.category}
                      purity={ornament.purity}
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div className="w-full h-full aspect-[4/3] md:aspect-auto">
                <OrnamentImage
                  src=""
                  alt={ornament.name}
                  category={ornament.category}
                  purity={ornament.purity}
                />
              </div>
            )}

            {/* Sideways Navigation Arrows & Counter */}
            {hasMultiple ? (
              <>
                <button
                  type="button"
                  onClick={() => scrollToIndex(activeIndex - 1)}
                  disabled={activeIndex === 0}
                  aria-label="Previous photo"
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-light-surface-container-lowest/90 border border-light-outline-variant text-light-primary flex items-center justify-center shadow-sm hover:bg-light-primary hover:text-light-on-primary disabled:opacity-35 transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToIndex(activeIndex + 1)}
                  disabled={activeIndex === gallery.length - 1}
                  aria-label="Next photo"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-light-surface-container-lowest/90 border border-light-outline-variant text-light-primary flex items-center justify-center shadow-sm hover:bg-light-primary hover:text-light-on-primary disabled:opacity-35 transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-xs bg-wine-burgundy/85 text-warm-ivory font-mono-code text-[11px] tabular-nums">
                  {activeIndex + 1} / {gallery.length}
                </span>
              </>
            ) : null}
          </div>

          {/* Horizontal Filmstrip for Sideways Glance & Direct Selection */}
          {hasMultiple ? (
            <div className="p-2.5 sm:p-3 border-t border-light-outline-variant/60 bg-light-surface flex items-center gap-2 overflow-x-auto no-scrollbar">
              {gallery.map((src, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={`thumb-${idx}-${src.slice(0, 20)}`}
                    type="button"
                    onClick={() => scrollToIndex(idx)}
                    aria-label={`View photo ${idx + 1} of ${gallery.length}`}
                    aria-current={isActive ? 'true' : undefined}
                    className={`relative w-16 h-12 shrink-0 rounded-xs overflow-hidden border transition-all cursor-pointer ${
                      isActive
                        ? 'border-light-primary ring-1 ring-light-primary opacity-100'
                        : 'border-light-outline-variant opacity-65 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={src}
                      alt=""
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          ) : null}
        </div>

        {/* Contiguous Piece Specification & Sticky WhatsApp Enquiry Column */}
        <div className="md:col-span-5 flex flex-col justify-between md:overflow-y-auto">
          <div className="p-4 sm:p-6 flex flex-col gap-3">
            <div className="flex items-start justify-between gap-3">
              <span className="font-mono-code text-[11px] uppercase tracking-wider text-light-on-surface-variant">
                {ornament.sku}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close details"
                className="hidden sm:inline-flex p-1 text-light-on-surface-variant hover:text-light-primary transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <h3
              id="ornament-detail-title"
              className="font-title text-[20px] leading-[26px] sm:text-[26px] sm:leading-[32px] font-semibold text-light-on-surface"
            >
              {ornament.name}
            </h3>

            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12px] sm:text-[13px] text-light-on-surface-variant tabular-nums border-y border-light-outline-variant/60 py-2">
              <span>{ornament.purity}</span>
              <span aria-hidden="true">·</span>
              <span>{ornament.weight}</span>
              <span aria-hidden="true">·</span>
              <span className="text-light-primary uppercase font-label text-[10px] sm:text-[11px] tracking-[1.2px]">
                {ornament.status}
              </span>
            </div>

            <p className="font-body text-[13px] leading-[20px] sm:text-[15px] sm:leading-[24px] text-light-on-surface-variant pt-0.5">
              {ornament.description}
            </p>

            <div className="flex items-center gap-2 text-[12px] text-light-on-surface-variant bg-light-surface-container-low px-3 py-2 rounded-sm mt-1">
              <BadgeCheck className="w-4 h-4 text-light-primary shrink-0" aria-hidden="true" />
              <span>{t.certificationValue}</span>
            </div>
          </div>

          {/* Sticky Bottom CTAs on Mobile for One-Thumb Access */}
          <div className="sticky bottom-0 z-20 bg-light-surface-container-lowest border-t border-light-outline-variant/60 p-4 pb-[max(1rem,env(safe-area-inset-bottom))] md:static md:border-t-0 md:px-6 md:pb-6 md:pt-0 flex flex-col gap-2.5">
            {cartQuantity > 0 ? (
              <div className="flex items-center gap-2">
                <div className="inline-flex items-center border border-light-primary rounded-sm bg-light-surface-container-low min-h-[44px]">
                  <button
                    type="button"
                    onClick={() => onUpdateCartQuantity(ornament.id, -1)}
                    aria-label={`Decrease quantity for ${ornament.name}`}
                    className="w-11 h-11 flex items-center justify-center text-light-primary hover:bg-light-primary hover:text-light-on-primary transition-colors cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-3 font-mono-code text-[14px] font-medium text-light-primary tabular-nums">
                    {cartQuantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => onUpdateCartQuantity(ornament.id, 1)}
                    aria-label={`Increase quantity for ${ornament.name}`}
                    className="w-11 h-11 flex items-center justify-center text-light-primary hover:bg-light-primary hover:text-light-on-primary transition-colors cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={onOpenCart}
                  className="flex-1 inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-sm bg-light-primary text-light-on-primary hover:bg-brand-maroon font-label text-[12px] tracking-[1.1px] uppercase transition-colors cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{t.enquiryBag}</span>
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => onAddToCart(ornament)}
                className="inline-flex items-center justify-center gap-2 w-full min-h-[44px] px-4 py-2.5 rounded-sm bg-light-primary text-light-on-primary hover:bg-brand-maroon font-label text-[12px] sm:text-[13px] tracking-[1.1px] uppercase transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{t.addToBag}</span>
              </button>
            )}

            <a
              href={buildWhatsAppEnquiryUrl(ornament)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full min-h-[44px] px-4 py-2.5 rounded-sm bg-light-whatsapp text-light-on-whatsapp uppercase tracking-wider hover:opacity-90 transition-opacity"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="font-label text-[12px] sm:text-[13px] tracking-[1.1px] uppercase text-center">
                {t.askDetailsWhatsApp}
              </span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

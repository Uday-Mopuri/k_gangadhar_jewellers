import { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import {
  buildWhatsAppCartEnquiryUrl,
  buildWhatsAppCartMessage,
} from '../data/heritageCatalog';
import type { EnquiryCartItem } from '../hooks/useEnquiryCart';
import type { Translations } from '../i18n/translations';
import { getOrnamentGallery } from '../utils/validation';
import { OrnamentImage } from './OrnamentImage';

interface EnquiryCartDrawerProps {
  open: boolean;
  items: EnquiryCartItem[];
  totalQuantity: number;
  onClose: () => void;
  onUpdateQuantity: (ornamentId: string, delta: number) => void;
  onRemoveItem: (ornamentId: string) => void;
  onClearCart: () => void;
  t: Translations;
}

export function EnquiryCartDrawer({
  open,
  items,
  totalQuantity,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  t,
}: EnquiryCartDrawerProps) {
  const [customerNote, setCustomerNote] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(buildWhatsAppCartMessage(items, customerNote));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleBrowseCatalog = () => {
    onClose();
    const el = document.getElementById('catalog');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-light-on-surface/55 backdrop-blur-[2px] flex items-end sm:items-stretch sm:justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-cart-title"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-md bg-light-surface-container-lowest border-t sm:border-t-0 sm:border-l border-light-outline-variant rounded-t-2xl sm:rounded-none shadow-2xl flex flex-col max-h-[90dvh] sm:max-h-none sm:h-full overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mobile Drag Handle */}
        <div className="sm:hidden pt-2.5 pb-1 flex items-center justify-center shrink-0">
          <div className="w-10 h-1 rounded-full bg-light-outline-variant" aria-hidden="true" />
        </div>

        {/* Drawer Header */}
        <header className="px-4 sm:px-6 py-3 sm:py-4 border-b border-light-outline-variant/70 flex items-center justify-between gap-3 bg-light-surface shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-antique-gold/20 border border-antique-gold/50 text-light-primary flex items-center justify-center shrink-0">
              <ShoppingBag className="w-4 h-4" aria-hidden="true" />
            </div>
            <div className="flex flex-col">
              <h2
                id="enquiry-cart-title"
                className="font-headline text-[22px] leading-[26px] font-medium text-light-primary italic"
              >
                {t.enquiryBag}
              </h2>
              <span className="font-label text-[11px] uppercase tracking-[1.1px] text-light-on-surface-variant tabular-nums">
                {t.piecesSelected(totalQuantity)}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {items.length > 0 ? (
              <button
                type="button"
                onClick={onClearCart}
                className="font-label text-[11px] uppercase tracking-[1px] text-light-on-surface-variant hover:text-light-primary px-2 py-1 transition-colors cursor-pointer"
              >
                {t.clearBag}
              </button>
            ) : null}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close enquiry bag"
              className="p-1.5 text-light-on-surface-variant hover:text-light-primary transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </header>

        {/* Cart Items & Optional Note */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 flex flex-col gap-4">
          {items.length === 0 ? (
            <div className="my-auto py-10 px-4 text-center flex flex-col items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-light-surface-container border border-light-outline-variant/60 flex items-center justify-center text-light-primary">
                <ShoppingBag className="w-6 h-6" aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-1.5 max-w-xs">
                <p className="font-headline text-[22px] leading-[28px] font-medium text-light-on-surface">
                  {t.bagEmptyTitle}
                </p>
                <p className="font-body text-[13px] leading-[20px] text-light-on-surface-variant">
                  {t.bagEmptyDescription}
                </p>
              </div>
              <button
                type="button"
                onClick={handleBrowseCatalog}
                className="px-5 py-2.5 rounded-sm bg-light-primary text-light-on-primary hover:bg-brand-maroon font-label text-[12px] uppercase tracking-[1.3px] transition-colors cursor-pointer"
              >
                {t.browseCatalog}
              </button>
            </div>
          ) : (
            <>
              <ul className="flex flex-col gap-3">
                {items.map(({ ornament, quantity }) => {
                  const gallery = getOrnamentGallery(ornament);
                  const thumbSrc = gallery[0] ?? '';
                  return (
                    <li
                      key={ornament.id}
                      className="flex items-stretch gap-3 p-2.5 rounded-sm border border-light-outline-variant/80 bg-light-surface-container-lowest"
                    >
                      <div className="w-20 h-20 rounded-xs overflow-hidden bg-light-surface-container shrink-0">
                        <OrnamentImage
                          src={thumbSrc}
                          alt={ornament.name}
                          category={ornament.category}
                          purity={ornament.purity}
                        />
                      </div>

                      <div className="flex-1 min-w-0 flex flex-col justify-between gap-1.5">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className="font-title text-[16px] leading-[20px] font-semibold text-light-on-surface line-clamp-2">
                              {ornament.name}
                            </p>
                            <p className="font-body text-[12px] leading-[17px] text-light-on-surface-variant tabular-nums">
                              {ornament.purity} · {ornament.weight}
                            </p>
                            <p className="font-mono-code text-[10px] text-light-outline uppercase tracking-wider">
                              {ornament.sku}
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() => onRemoveItem(ornament.id)}
                            aria-label={`Remove ${ornament.name}`}
                            className="p-1 text-light-outline hover:text-light-primary transition-colors shrink-0 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="flex items-center justify-between gap-2 pt-1">
                          <span className="font-label text-[10px] uppercase tracking-[1px] text-light-primary">
                            {ornament.status}
                          </span>

                          {/* Quantity Stepper */}
                          <div className="inline-flex items-center border border-light-outline-variant rounded-sm bg-light-surface">
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(ornament.id, -1)}
                              aria-label={`Decrease quantity for ${ornament.name}`}
                              className="w-7 h-7 flex items-center justify-center text-light-on-surface-variant hover:text-light-primary transition-colors cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-7 text-center font-mono-code text-[12px] font-medium text-light-on-surface tabular-nums">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(ornament.id, 1)}
                              aria-label={`Increase quantity for ${ornament.name}`}
                              className="w-7 h-7 flex items-center justify-center text-light-on-surface-variant hover:text-light-primary transition-colors cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>

              <label className="flex flex-col gap-1.5 pt-1">
                <span className="font-label text-[11px] uppercase tracking-[1.1px] text-light-on-surface-variant">
                  {t.optionalNoteLabel}
                </span>
                <textarea
                  rows={2}
                  maxLength={300}
                  value={customerNote}
                  onChange={(e) => setCustomerNote(e.target.value)}
                  placeholder={t.optionalNotePlaceholder}
                  className="w-full rounded-sm border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 text-[16px] sm:text-[14px] text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:outline-none resize-none"
                />
              </label>
            </>
          )}
        </div>

        {/* Sticky Bottom WhatsApp Multi-Item Enquiry Action */}
        {items.length > 0 ? (
          <footer className="sticky bottom-0 z-10 border-t border-light-outline-variant/70 bg-light-surface p-4 pb-[max(1rem,env(safe-area-inset-bottom))] flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => void handleCopySummary()}
              title={t.copyEnquiryList}
              className="inline-flex items-center justify-center gap-1.5 min-h-[46px] px-3.5 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary hover:text-light-primary transition-colors shrink-0 cursor-pointer"
            >
              {copied ? (
                <Check className="w-4 h-4 text-light-whatsapp" aria-hidden="true" />
              ) : (
                <Copy className="w-4 h-4" aria-hidden="true" />
              )}
              <span className="font-label text-[11px] uppercase tracking-[1px]">
                {copied ? t.copiedList : t.copyEnquiryList}
              </span>
            </button>

            <a
              href={buildWhatsAppCartEnquiryUrl(items, customerNote)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 min-h-[46px] px-4 py-3 rounded-sm bg-light-whatsapp text-light-on-whatsapp uppercase tracking-wider hover:opacity-90 transition-opacity"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="font-label text-[12px] sm:text-[13px] tracking-[1px] uppercase text-center">
                {t.enquireAllWhatsApp(totalQuantity)}
              </span>
            </a>
          </footer>
        ) : null}
      </div>
    </div>
  );
}

import {
  BadgeCheck,
  Clock,
  Gem,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { buildWhatsAppEnquiryUrl } from '../data/heritageCatalog';
import type { Translations } from '../i18n/translations';

interface HeritageSectionProps {
  t: Translations;
}

export function HeritageSection({ t }: HeritageSectionProps) {
  return (
    <section id="heritage" className="py-8 px-4 sm:py-16 sm:px-6 scroll-mt-13 sm:scroll-mt-16">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-7 sm:gap-10 items-start">
        {/* Left Column: Brand Story */}
        <div className="flex flex-col items-start gap-3 sm:gap-4">
          <span className="font-label text-[10px] sm:text-[11px] leading-[14px] sm:leading-[16px] font-medium text-light-primary uppercase tracking-[1.8px] sm:tracking-widest">
            {t.heritageEyebrow}
          </span>
          <h2 className="font-headline text-[24px] leading-[30px] md:text-[36px] md:leading-[44px] font-medium text-light-on-surface italic">
            {t.brandName}
          </h2>
          <p className="font-body text-[13px] leading-[20px] sm:text-[15px] sm:leading-[24px] tracking-[0.1px] text-light-on-surface-variant max-w-prose text-pretty">
            {t.heritageP1}
          </p>
          <p className="font-body text-[13px] leading-[20px] sm:text-[15px] sm:leading-[24px] tracking-[0.1px] text-light-on-surface-variant max-w-prose text-pretty">
            {t.heritageP2}
          </p>
          <div className="pt-1 sm:pt-2 w-full sm:w-auto">
            <a
              href={buildWhatsAppEnquiryUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-5 py-2.5 sm:px-6 sm:py-3 rounded-sm bg-light-whatsapp text-light-on-whatsapp uppercase tracking-widest hover:opacity-90 transition-opacity duration-150"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span className="font-label text-[11px] sm:text-[13px] leading-[16px] sm:leading-[18px] tracking-[1.4px] sm:tracking-[1.5px] uppercase">
                {t.chatWhatsApp}
              </span>
            </a>
          </div>
        </div>

        {/* Right Column: Store Details */}
        <dl className="flex flex-col gap-4 sm:gap-6 p-4 sm:p-0 rounded-sm border border-antique-gold/35 sm:border-0 bg-light-surface-container-lowest sm:bg-transparent md:pl-8">
          <div className="flex items-start gap-3 sm:gap-4">
            <MapPin
              className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-light-primary mt-0.5 sm:mt-1 shrink-0"
              aria-hidden="true"
            />
            <div className="flex flex-col gap-0.5 sm:gap-1">
              <dt className="font-label text-[10px] sm:text-[11px] leading-[14px] sm:leading-[16px] font-medium text-light-on-surface-variant uppercase tracking-[1.6px] sm:tracking-widest">
                {t.addressLabel}
              </dt>
              <dd className="font-body text-[13px] leading-[20px] sm:text-[15px] sm:leading-[24px] text-light-on-surface">
                {t.addressValue}
              </dd>
            </div>
          </div>

          <div className="flex items-start gap-3 sm:gap-4">
            <Phone
              className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-light-primary mt-0.5 sm:mt-1 shrink-0"
              aria-hidden="true"
            />
            <div className="flex flex-col gap-0.5 sm:gap-1">
              <dt className="font-label text-[10px] sm:text-[11px] leading-[14px] sm:leading-[16px] font-medium text-light-on-surface-variant uppercase tracking-[1.6px] sm:tracking-widest">
                {t.phoneLabel}
              </dt>
              <dd className="font-body text-[13px] leading-[20px] sm:text-[15px] sm:leading-[24px] text-light-on-surface tabular-nums">
                <a href="tel:+919502055378" className="hover:text-light-primary transition-colors">
                  +91 95020 55378
                </a>
                <span className="mx-1.5 sm:mx-2 text-light-outline">·</span>
                <a href="tel:+919440004700" className="hover:text-light-primary transition-colors">
                  +91 94400 04700
                </a>
              </dd>
            </div>
          </div>

          <div className="flex items-start gap-3 sm:gap-4">
            <Instagram
              className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-light-primary mt-0.5 sm:mt-1 shrink-0"
              aria-hidden="true"
            />
            <div className="flex flex-col gap-0.5 sm:gap-1">
              <dt className="font-label text-[10px] sm:text-[11px] leading-[14px] sm:leading-[16px] font-medium text-light-on-surface-variant uppercase tracking-[1.6px] sm:tracking-widest">
                {t.instagramLabel}
              </dt>
              <dd className="font-body text-[13px] leading-[20px] sm:text-[15px] sm:leading-[24px] text-light-on-surface">
                <a
                  href="https://instagram.com/k_gangadhar_jewellers"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-light-primary transition-colors"
                >
                  @k_gangadhar_jewellers
                </a>
              </dd>
            </div>
          </div>

          <div className="flex items-start gap-3 sm:gap-4">
            <Clock
              className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-light-primary mt-0.5 sm:mt-1 shrink-0"
              aria-hidden="true"
            />
            <div className="flex flex-col gap-0.5 sm:gap-1">
              <dt className="font-label text-[10px] sm:text-[11px] leading-[14px] sm:leading-[16px] font-medium text-light-on-surface-variant uppercase tracking-[1.6px] sm:tracking-widest">
                {t.hoursLabel}
              </dt>
              <dd className="font-body text-[13px] leading-[20px] sm:text-[15px] sm:leading-[24px] text-light-on-surface">
                {t.hoursValue}
              </dd>
            </div>
          </div>

          <div className="flex items-start gap-3 sm:gap-4">
            <Gem
              className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-light-primary mt-0.5 sm:mt-1 shrink-0"
              aria-hidden="true"
            />
            <div className="flex flex-col gap-0.5 sm:gap-1">
              <dt className="font-label text-[10px] sm:text-[11px] leading-[14px] sm:leading-[16px] font-medium text-light-on-surface-variant uppercase tracking-[1.6px] sm:tracking-widest">
                {t.specialityLabel}
              </dt>
              <dd className="font-body text-[13px] leading-[20px] sm:text-[15px] sm:leading-[24px] text-light-on-surface">
                {t.specialityValue}
              </dd>
            </div>
          </div>

          <div className="flex items-start gap-3 sm:gap-4">
            <BadgeCheck
              className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-light-primary mt-0.5 sm:mt-1 shrink-0"
              aria-hidden="true"
            />
            <div className="flex flex-col gap-0.5 sm:gap-1">
              <dt className="font-label text-[10px] sm:text-[11px] leading-[14px] sm:leading-[16px] font-medium text-light-on-surface-variant uppercase tracking-[1.6px] sm:tracking-widest">
                {t.certificationLabel}
              </dt>
              <dd className="font-body text-[13px] leading-[20px] sm:text-[15px] sm:leading-[24px] text-light-on-surface tabular-nums">
                {t.certificationValue}
              </dd>
            </div>
          </div>
        </dl>
      </div>
    </section>
  );
}

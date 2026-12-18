import type { Translations } from '../i18n/translations';

interface FooterProps {
  t: Translations;
}

export function Footer({ t }: FooterProps) {
  return (
    <footer className="border-t border-light-outline-variant/60 py-6 px-4 sm:py-8 sm:px-6 bg-light-surface-container-lowest">
      <div className="max-w-6xl mx-auto flex flex-col items-center text-center gap-1 sm:gap-1.5">
        <p className="font-title text-[18px] leading-[24px] sm:text-[22px] sm:leading-[28px] font-semibold text-light-primary">
          {t.footerTitle}
        </p>
        <p className="font-label text-[10px] sm:text-[11px] leading-[14px] sm:leading-[16px] font-medium text-light-on-surface-variant uppercase tracking-[1.4px] sm:tracking-widest tabular-nums">
          {t.footerMeta}
        </p>
      </div>
    </footer>
  );
}

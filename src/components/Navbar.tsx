import { KeyRound, LogOut, ShieldCheck } from 'lucide-react';
import type { User } from 'firebase/auth';
import { KG_LOGO_URL } from '../data/heritageCatalog';
import type { Language, Translations } from '../i18n/translations';

interface NavbarProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  t: Translations;
  user: User | null;
  isAdmin: boolean;
  authBusy: boolean;
  onSignIn: () => void;
  onSignOut: () => void;
}

const LANGUAGES: { code: Language; label: string; ariaLabel: string }[] = [
  { code: 'en', label: 'EN', ariaLabel: 'English' },
  { code: 'te', label: 'తె', ariaLabel: 'Telugu' },
  { code: 'hi', label: 'हिं', ariaLabel: 'Hindi' },
];

export function Navbar({
  language,
  onLanguageChange,
  t,
  user,
  isAdmin,
  authBusy,
  onSignIn,
  onSignOut,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-antique-gold/30 sm:border-light-outline-variant/60 bg-light-surface/95 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-3.5 sm:px-6 h-13 sm:h-auto sm:py-4 flex items-center justify-between gap-2 sm:gap-4">
        {/* Brand Badge with attached KG logo.jpg */}
        <a href="#top" className="flex items-center gap-2 sm:gap-3.5 group min-w-0">
          <div className="w-7 h-7 sm:w-10 sm:h-10 rounded-full border border-antique-gold/65 sm:border-light-primary/65 overflow-hidden bg-brand-maroon shrink-0 shadow-xs">
            <img
              src={KG_LOGO_URL}
              alt="K. Gangadhar Jewellers KG Monogram"
              className="w-full h-full object-cover scale-[1.42]"
            />
          </div>
          <span className="font-label sm:font-body text-[11px] sm:text-[16px] leading-[16px] sm:leading-[24px] tracking-[1.4px] sm:tracking-[0.15px] uppercase sm:normal-case text-light-primary sm:text-light-on-surface group-hover:text-light-primary transition-colors duration-150 truncate">
            <span className="sm:hidden">{t.brandName}</span>
            <span className="hidden sm:inline">{t.brandName}</span>
          </span>
        </a>

        {/* Minimal Desktop Navigation Links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          <a
            href="#collections"
            className="font-label text-[12px] uppercase tracking-[1.4px] text-light-on-surface-variant hover:text-light-primary transition-colors whitespace-nowrap"
          >
            {t.navCollections}
          </a>
          <a
            href="#catalog"
            className="font-label text-[12px] uppercase tracking-[1.4px] text-light-on-surface-variant hover:text-light-primary transition-colors whitespace-nowrap"
          >
            {t.navCatalog}
          </a>
          <a
            href="#heritage"
            className="font-label text-[12px] uppercase tracking-[1.4px] text-light-on-surface-variant hover:text-light-primary transition-colors whitespace-nowrap"
          >
            {t.navHeritage}
          </a>
        </nav>

        {/* Right Controls: Language Switcher & Owner Access */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <nav
            aria-label="Language switcher"
            className="flex items-center border border-antique-gold/45 sm:border-light-outline-variant rounded-sm overflow-hidden"
          >
            {LANGUAGES.map((item) => {
              const active = language === item.code;
              return (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => onLanguageChange(item.code)}
                  aria-label={item.ariaLabel}
                  aria-pressed={active}
                  className={`px-2 py-1 sm:px-3 sm:py-1.5 transition-colors duration-150 ease-out cursor-pointer ${
                    active
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-light-surface-container-low text-light-on-surface-variant hover:text-light-on-surface'
                  }`}
                >
                  <span className="font-label text-[10px] sm:text-[11px] leading-[14px] sm:leading-[16px] tracking-[0.8px] sm:tracking-[1.2px] font-medium">
                    {item.label}
                  </span>
                </button>
              );
            })}
          </nav>

          {user ? (
            <button
              type="button"
              onClick={onSignOut}
              disabled={authBusy}
              title={user.email ?? 'Signed in'}
              className="inline-flex items-center justify-center gap-1.5 h-7 sm:h-auto px-2 sm:px-2.5 sm:py-1.5 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant hover:border-light-primary hover:text-light-primary transition-colors cursor-pointer"
            >
              {isAdmin ? (
                <ShieldCheck className="w-3.5 h-3.5 text-antique-gold" aria-hidden="true" />
              ) : null}
              <span className="hidden sm:inline font-label text-[11px] uppercase tracking-[1.1px]">
                {t.signOut}
              </span>
              <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onSignIn}
              disabled={authBusy}
              title={t.ownerSignIn}
              aria-label={t.ownerSignIn}
              className="inline-flex items-center justify-center gap-1.5 h-7 sm:h-auto px-2 sm:px-2.5 sm:py-1.5 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant hover:border-light-primary hover:text-light-primary transition-colors cursor-pointer"
            >
              <KeyRound className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline font-label text-[11px] uppercase tracking-[1.1px]">
                {t.ownerSignIn}
              </span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}


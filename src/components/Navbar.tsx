import { useEffect, useRef, useState } from 'react';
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

type SectionKey = 'collections' | 'catalog' | 'heritage';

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
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionKey | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let rafId = 0;

    const updateScrollState = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      setScrolled(scrollY > 20);

      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${progress})`;
      }

      const probeY = scrollY + 140;
      const sections: SectionKey[] = ['heritage', 'catalog', 'collections'];
      let current: SectionKey | null = null;
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && probeY >= el.offsetTop) {
          current = id;
          break;
        }
      }
      setActiveSection(current);
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScrollState);
      }
    };

    updateScrollState();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const navItems: { id: SectionKey; label: string }[] = [
    { id: 'collections', label: t.navCollections },
    { id: 'catalog', label: t.navCatalog },
    { id: 'heritage', label: t.navHeritage },
  ];

  return (
    <header className="fixed top-2 sm:top-3 inset-x-0 z-30 px-2.5 sm:px-5 pointer-events-none">
      <div
        className={`pointer-events-auto relative max-w-6xl mx-auto overflow-hidden rounded-full sm:rounded-2xl border border-white/75 transition-all duration-300 ease-out ${
          scrolled
            ? 'bg-[#fffaf5]/72 backdrop-blur-2xl backdrop-saturate-[180%] ring-1 ring-antique-gold/40 shadow-[0_12px_36px_-10px_rgba(91,20,50,0.22),inset_0_1px_0_rgba(255,255,255,0.92)]'
            : 'bg-[#fffaf5]/58 backdrop-blur-xl backdrop-saturate-[150%] ring-1 ring-antique-gold/25 shadow-[0_8px_28px_-12px_rgba(91,20,50,0.14),inset_0_1px_0_rgba(255,255,255,0.85)]'
        }`}
      >
        <div
          className={`px-3 sm:px-5 h-12 sm:h-auto flex items-center justify-between gap-2 sm:gap-4 transition-[padding] duration-300 ease-out ${
            scrolled ? 'sm:py-2.5' : 'sm:py-3.5'
          }`}
        >
          {/* Brand Badge with attached KG logo.jpg */}
          <a href="#top" className="flex items-center gap-2 sm:gap-3 group min-w-0">
            <div
              className={`w-7 h-7 rounded-full border border-antique-gold/65 sm:border-light-primary/65 overflow-hidden bg-brand-maroon shrink-0 shadow-xs transition-[width,height] duration-300 ease-out ${
                scrolled ? 'sm:w-9 sm:h-9' : 'sm:w-10 sm:h-10'
              }`}
            >
              <img
                src={KG_LOGO_URL}
                alt="K. Gangadhar Jewellers KG Monogram"
                className="w-full h-full object-cover scale-[1.42]"
              />
            </div>
            <span className="font-label sm:font-body text-[11px] sm:text-[16px] leading-[16px] sm:leading-[24px] tracking-[1.3px] sm:tracking-[0.15px] uppercase sm:normal-case text-light-primary sm:text-light-on-surface group-hover:text-light-primary transition-colors duration-150 truncate">
              {t.brandName}
            </span>
          </a>

          {/* Minimal Desktop Navigation Links with Glass Active Highlight */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1.5">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative px-3.5 py-1.5 rounded-full font-label text-[12px] uppercase tracking-[1.4px] transition-all duration-200 whitespace-nowrap ${
                    isActive
                      ? 'text-light-primary font-medium bg-white/60 ring-1 ring-antique-gold/30 shadow-xs'
                      : 'text-light-on-surface-variant hover:text-light-primary hover:bg-white/40'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute left-3.5 right-3.5 bottom-0.5 h-[1.5px] rounded-full bg-antique-gold transition-transform duration-200 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Right Controls: Glass Language Switcher & Owner Access */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <nav
              aria-label="Language switcher"
              className="flex items-center bg-white/45 backdrop-blur-md border border-white/75 ring-1 ring-antique-gold/25 rounded-full overflow-hidden p-0.5"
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
                    className={`px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full transition-all duration-150 ease-out cursor-pointer ${
                      active
                        ? 'bg-light-primary text-light-on-primary shadow-xs'
                        : 'text-light-on-surface-variant hover:text-light-on-surface hover:bg-white/50'
                    }`}
                  >
                    <span className="font-label text-[10px] sm:text-[11px] leading-[14px] sm:leading-[16px] tracking-[0.6px] sm:tracking-[1px] font-medium">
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
                className="inline-flex items-center justify-center gap-1.5 h-7 sm:h-auto px-2 sm:px-3 sm:py-1.5 rounded-full bg-white/55 hover:bg-white/80 backdrop-blur-md border border-white/75 ring-1 ring-antique-gold/25 text-light-on-surface-variant hover:text-light-primary transition-all cursor-pointer shadow-xs"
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
                className="inline-flex items-center justify-center gap-1.5 h-7 sm:h-auto px-2 sm:px-3 sm:py-1.5 rounded-full bg-white/55 hover:bg-white/80 backdrop-blur-md border border-white/75 ring-1 ring-antique-gold/25 text-light-on-surface-variant hover:text-light-primary transition-all cursor-pointer shadow-xs"
              >
                <KeyRound className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden sm:inline font-label text-[11px] uppercase tracking-[1.1px]">
                  {t.ownerSignIn}
                </span>
              </button>
            )}
          </div>
        </div>

        {/* Subtle antique-gold scroll progress hairline hugging bottom of glass bar */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 inset-x-0 h-[2px] overflow-hidden pointer-events-none"
        >
          <div
            ref={progressRef}
            className="h-full w-full bg-antique-gold/85 origin-left scale-x-0 will-change-transform"
          />
        </div>
      </div>
    </header>
  );
}



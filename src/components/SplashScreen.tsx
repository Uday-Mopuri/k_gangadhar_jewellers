import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { KG_LOGO_URL } from '../data/heritageCatalog';
import type { Translations } from '../i18n/translations';

interface SplashScreenProps {
  visible: boolean;
  onComplete: () => void;
  t: Translations;
}

export function SplashScreen({ visible, onComplete, t }: SplashScreenProps) {
  useEffect(() => {
    if (!visible) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const durationMs = prefersReducedMotion ? 600 : 2200;

    const timer = window.setTimeout(() => {
      onComplete();
    }, durationMs);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(timer);
    };
  }, [visible, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="kg-splash-overlay"
          initial={{ y: '0%' }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] h-[100dvh] w-full overflow-hidden bg-[#5B1432] text-warm-ivory flex flex-col items-center justify-center px-6 py-12 will-change-transform"
          role="dialog"
          aria-modal="true"
          aria-label="K. Gangadhar Jewellers Introduction"
        >
          {/* Subtle radial spotlight layer over solid wine-burgundy backdrop */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 splash-spotlight" />
          {/* Centerpiece: Circular KG Logo with Radial Gold Glow & Diagonal Shimmer, Title, 2.2s Gold Progress Bar */}
          <div className="relative z-10 flex flex-col items-center text-center gap-7 sm:gap-8 max-w-2xl">
            {/* 0.0s - 0.6s: Circular KG Logo Emblem scaling 0.85 -> 1.0 with subtle radial gold glow */}
            <div className="relative flex items-center justify-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-6 rounded-full bg-antique-gold/20 blur-2xl animate-kg-glow"
              />
              <motion.div
                initial={{ scale: 0.85, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex items-center justify-center will-change-transform"
              >
                <div className="relative w-36 h-36 sm:w-44 sm:h-44 md:w-48 md:h-48 rounded-full p-2 border border-antique-gold/55 flex items-center justify-center">
                  <div className="relative w-full h-full rounded-full overflow-hidden border border-warm-ivory/75 bg-wine-burgundy">
                    <img
                      src={KG_LOGO_URL}
                      alt="K. Gangadhar Jewellers KG Circular Monogram"
                      className="w-full h-full object-cover scale-[1.36]"
                    />
                    {/* 0.3s - 1.1s: Smooth diagonal metallic gold shimmer across logo circle */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-[-35%] -left-1/2 w-1/2 bg-gradient-to-r from-transparent via-antique-gold/55 to-transparent animate-kg-shimmer"
                    />
                  </div>
                </div>
              </motion.div>
            </div>

            {/* 0.5s - 1.2s: Wide-tracked ivory serif capitals + small-caps heritage subtitle */}
            <div className="flex flex-col items-center gap-3">
              <motion.h1
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="font-cormorant-garamond text-[26px] leading-[34px] sm:text-[34px] sm:leading-[42px] md:text-[50px] md:leading-[58px] font-medium text-warm-ivory uppercase wide-serif-tracking text-balance will-change-transform"
              >
                {t.brandTitleUpper}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="font-label text-[10px] sm:text-[11px] leading-[16px] font-medium text-warm-ivory-soft uppercase small-caps-tracking will-change-transform"
              >
                {t.splashSubtitle}
              </motion.p>
            </div>

            {/* 0.0s - 2.2s: Razor-thin (2px) antique gold (#C59B27) progress bar */}
            <div
              role="progressbar"
              aria-label="Loading K. Gangadhar Jewellers"
              aria-valuemin={0}
              aria-valuemax={100}
              className="w-52 sm:w-64 h-[2px] bg-gold-track rounded-full overflow-hidden"
            >
              <div className="h-full w-full bg-antique-gold rounded-full animate-kg-progress" />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}


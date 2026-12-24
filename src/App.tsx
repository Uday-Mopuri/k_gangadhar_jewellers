import { useCallback, useMemo, useState } from 'react';
import { MessageCircle, ShoppingBag, X } from 'lucide-react';
import { CatalogSection } from './components/CatalogSection';
import { CollectionsSection } from './components/CollectionsSection';
import { EnquiryCartDrawer } from './components/EnquiryCartDrawer';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { HeritageSection } from './components/HeritageSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { SplashScreen } from './components/SplashScreen';
import { buildWhatsAppEnquiryUrl } from './data/heritageCatalog';
import { useEnquiryCart } from './hooks/useEnquiryCart';
import { useFirestoreCatalog } from './hooks/useFirestoreCatalog';
import { TRANSLATIONS, type Language } from './i18n/translations';
import type { OrnamentCategory } from './types/ornament';

function StorefrontApp() {
  const [showSplash, setShowSplash] = useState(true);
  const [language, setLanguage] = useState<Language>('en');
  const [activeCategory, setActiveCategory] = useState<OrnamentCategory>('gold');
  const [cartOpen, setCartOpen] = useState(false);

  const {
    user,
    isAdmin,
    authBusy,
    ornaments,
    isLiveFromFirestore,
    loadingCatalog,
    seededInDb,
    saving,
    seeding,
    fatalError,
    notice,
    dismissNotice,
    handleSignIn,
    handleSignOut,
    seedHeritageCatalog,
    saveOrnament,
    deleteOrnament,
  } = useFirestoreCatalog();

  if (fatalError) {
    throw fatalError;
  }

  const {
    items: cartItems,
    totalQuantity: cartTotalQuantity,
    getQuantity: getCartQuantity,
    addItem: addToCart,
    updateQuantity: updateCartQuantity,
    removeItem: removeCartItem,
    clearCart,
  } = useEnquiryCart(ornaments);

  const t = TRANSLATIONS[language];

  const handleSplashComplete = useCallback(() => {
    setShowSplash(false);
  }, []);

  const categoryCounts = useMemo<Record<OrnamentCategory, number>>(() => {
    const counts: Record<OrnamentCategory, number> = {
      gold: 0,
      silver: 0,
      diamond: 0,
      platinum: 0,
    };
    for (const item of ornaments) {
      if (item.category in counts) {
        counts[item.category] += 1;
      }
    }
    return counts;
  }, [ornaments]);

  return (
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-light-surface text-light-on-surface">
      {/* Initial Wine-Burgundy Splash Screen with KG Logo, Shimmer & 2.2s Gold Progress Bar */}
      <SplashScreen visible={showSplash} onComplete={handleSplashComplete} t={t} />

      {/* Dynamic Fixed Top Navbar with attached logo.jpg badge */}
      <Navbar
        language={language}
        onLanguageChange={setLanguage}
        t={t}
        user={user}
        isAdmin={isAdmin}
        authBusy={authBusy}
        onSignIn={() => void handleSignIn()}
        onSignOut={() => void handleSignOut()}
      />

      {/* Subtle Toast Notice for Owner Actions */}
      {notice ? (
        <div className="fixed bottom-40 right-5 z-40 max-w-sm bg-wine-burgundy text-warm-ivory border border-antique-gold/50 rounded-sm px-4 py-3 shadow-lg flex items-center justify-between gap-3">
          <span className="font-body text-[13px]">{notice}</span>
          <button
            type="button"
            onClick={dismissNotice}
            aria-label="Dismiss notification"
            className="text-warm-ivory-soft hover:text-antique-gold cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ) : null}

      <main id="top" className="flex-1 pt-[64px] sm:pt-[86px]">
        <HeroSection t={t} />
        <CollectionsSection
          counts={categoryCounts}
          onSelectCategory={setActiveCategory}
          t={t}
        />
        <CatalogSection
          ornaments={ornaments}
          counts={categoryCounts}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          loading={loadingCatalog}
          isAdmin={isAdmin}
          isLiveFromFirestore={isLiveFromFirestore}
          seededInDb={seededInDb}
          saving={saving}
          seeding={seeding}
          onSeedHeritage={seedHeritageCatalog}
          onSaveOrnament={saveOrnament}
          onDeleteOrnament={deleteOrnament}
          getCartQuantity={getCartQuantity}
          onAddToCart={addToCart}
          onUpdateCartQuantity={updateCartQuantity}
          onOpenCart={() => setCartOpen(true)}
          t={t}
        />
        <HeritageSection t={t} />
      </main>

      <Footer t={t} />

      {/* Floating Bottom-Right Stack: Enquiry Bag & WhatsApp Messages Enquiry */}
      <div className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-3.5 sm:bottom-5 sm:right-5 z-30 flex flex-col items-center gap-2.5 sm:gap-3">
        <button
          type="button"
          onClick={() => setCartOpen(true)}
          aria-label={`${t.enquiryBag} (${cartTotalQuantity})`}
          title={t.enquiryBag}
          className="relative w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-antique-gold text-light-primary border border-warm-ivory/40 shadow-lg flex items-center justify-center hover:scale-105 active:scale-95 transition-transform duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wine-burgundy cursor-pointer"
        >
          <ShoppingBag className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" />
          {cartTotalQuantity > 0 ? (
            <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full bg-wine-burgundy text-warm-ivory border border-warm-ivory font-mono-code text-[10px] font-medium flex items-center justify-center tabular-nums">
              {cartTotalQuantity}
            </span>
          ) : null}
        </button>

        <a
          href={buildWhatsAppEnquiryUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t.chatWhatsApp}
          title={t.chatWhatsApp}
          className="w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-[#25D366] text-white shadow-lg flex items-center justify-center hover:scale-105 active:scale-95 transition-transform duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wine-burgundy"
        >
          <MessageCircle className="w-5 h-5 sm:w-7 sm:h-7" aria-hidden="true" />
        </a>
      </div>

      {/* Multi-Item Enquiry Cart Drawer */}
      <EnquiryCartDrawer
        open={cartOpen}
        items={cartItems}
        totalQuantity={cartTotalQuantity}
        onClose={() => setCartOpen(false)}
        onUpdateQuantity={updateCartQuantity}
        onRemoveItem={removeCartItem}
        onClearCart={clearCart}
        t={t}
      />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <StorefrontApp />
    </ErrorBoundary>
  );
}

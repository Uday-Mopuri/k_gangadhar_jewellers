import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Database,
  Images,
  LayoutGrid,
  List,
  MessageCircle,
  Minus,
  Pencil,
  Plus,
  Search,
  ShoppingBag,
  SlidersHorizontal,
  Trash2,
  X,
} from 'lucide-react';
import { buildWhatsAppEnquiryUrl } from '../data/heritageCatalog';
import type { Translations } from '../i18n/translations';
import type { Ornament, OrnamentCategory, OrnamentFormInput } from '../types/ornament';
import { getOrnamentGallery } from '../utils/validation';
import { OrnamentDetailModal } from './OrnamentDetailModal';
import { OrnamentFormModal } from './OrnamentFormModal';
import { OrnamentImage } from './OrnamentImage';

interface CatalogSectionProps {
  ornaments: Ornament[];
  counts: Record<OrnamentCategory, number>;
  activeCategory: OrnamentCategory;
  onCategoryChange: (cat: OrnamentCategory) => void;
  loading: boolean;
  isAdmin: boolean;
  isLiveFromFirestore: boolean;
  seededInDb: boolean;
  saving: boolean;
  seeding: boolean;
  onSeedHeritage: () => Promise<void>;
  onSaveOrnament: (data: OrnamentFormInput, existingId?: string) => Promise<void>;
  onDeleteOrnament: (ornament: Ornament) => Promise<void>;
  getCartQuantity: (ornamentId: string) => number;
  onAddToCart: (ornament: Ornament) => void;
  onUpdateCartQuantity: (ornamentId: string, delta: number) => void;
  onOpenCart: () => void;
  t: Translations;
}

type WeightRangeFilter = 'all' | 'under50' | '50to250' | '250to500' | 'over500';

function parseWeightGrams(weight: string): number | null {
  const match = weight.toLowerCase().match(/(\d+(?:\.\d+)?)\s*(kg|g|gm|gms|grams?)?/);
  if (!match) return null;
  const value = Number.parseFloat(match[1]);
  if (Number.isNaN(value)) return null;
  const unit = match[2] ?? 'g';
  return unit.startsWith('kg') ? value * 1000 : value;
}

function matchesWeightRange(weight: string, range: WeightRangeFilter): boolean {
  if (range === 'all') return true;
  const grams = parseWeightGrams(weight);
  if (grams === null) return false;
  if (range === 'under50') return grams < 50;
  if (range === '50to250') return grams >= 50 && grams < 250;
  if (range === '250to500') return grams >= 250 && grams <= 500;
  return grams > 500;
}

export function CatalogSection({
  ornaments,
  counts,
  activeCategory,
  onCategoryChange,
  loading,
  isAdmin,
  isLiveFromFirestore,
  seededInDb,
  saving,
  seeding,
  onSeedHeritage,
  onSaveOrnament,
  onDeleteOrnament,
  getCartQuantity,
  onAddToCart,
  onUpdateCartQuantity,
  onOpenCart,
  t,
}: CatalogSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPurity, setSelectedPurity] = useState<string>('all');
  const [selectedWeight, setSelectedWeight] = useState<WeightRangeFilter>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedOrnament, setSelectedOrnament] = useState<Ornament | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [editingOrnament, setEditingOrnament] = useState<Ornament | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Ornament | null>(null);

  useEffect(() => {
    setSelectedPurity('all');
    setSelectedWeight('all');
  }, [activeCategory]);

  const tabs: { key: OrnamentCategory; label: string; count: number }[] = [
    { key: 'silver', label: t.silverTitle, count: counts.silver },
    { key: 'gold', label: t.goldTitle, count: counts.gold },
    { key: 'bespoke', label: t.bespokeTitle, count: counts.bespoke },
  ];

  const availablePurities = useMemo(() => {
    const unique = new Set<string>();
    for (const item of ornaments) {
      if (item.category === activeCategory && item.purity.trim()) {
        unique.add(item.purity.trim());
      }
    }
    return Array.from(unique);
  }, [ornaments, activeCategory]);

  const weightOptions: { key: WeightRangeFilter; label: string }[] = [
    { key: 'all', label: t.allWeights },
    { key: 'under50', label: t.weightUnder50 },
    { key: '50to250', label: t.weight50to250 },
    { key: '250to500', label: t.weight250to500 },
    { key: 'over500', label: t.weightOver500 },
  ];

  const hasActiveFilters =
    searchQuery.trim().length > 0 || selectedPurity !== 'all' || selectedWeight !== 'all';

  const resetAllFilters = () => {
    setSearchQuery('');
    setSelectedPurity('all');
    setSelectedWeight('all');
  };

  const filteredOrnaments = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ornaments.filter((item) => {
      if (item.category !== activeCategory) return false;
      if (selectedPurity !== 'all' && item.purity.trim() !== selectedPurity) return false;
      if (!matchesWeightRange(item.weight, selectedWeight)) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.purity.toLowerCase().includes(q) ||
        item.weight.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.sku.toLowerCase().includes(q)
      );
    });
  }, [ornaments, activeCategory, selectedPurity, selectedWeight, searchQuery]);

  const openAddModal = () => {
    setEditingOrnament(null);
    setFormOpen(true);
  };

  const openEditModal = (ornament: Ornament) => {
    setEditingOrnament(ornament);
    setFormOpen(true);
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    await onDeleteOrnament(deleteTarget);
    setDeleteTarget(null);
  };

  return (
    <section
      id="catalog"
      className="py-8 px-3 sm:py-16 sm:px-6 border-b border-light-outline-variant/50 scroll-mt-14 sm:scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto flex flex-col gap-4 sm:gap-6">
        {/* Owner Management Bar (visible exclusively to verified store admin) */}
        {isAdmin ? (
          <div className="p-3.5 sm:p-4 rounded-sm border border-antique-gold/50 bg-light-surface-container-lowest flex flex-wrap items-center justify-between gap-3 sm:gap-4">
            <div className="flex flex-col gap-0.5">
              <span className="font-label text-[11px] uppercase tracking-[1.4px] text-light-primary font-medium">
                {t.ownerManage}
              </span>
              <span className="font-body text-[13px] text-light-on-surface-variant">
                {isLiveFromFirestore
                  ? 'Changes sync immediately to the live Firestore ornament catalog.'
                  : 'Publish the 8 curated heritage pieces to Firestore or add a new ornament.'}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {!isLiveFromFirestore && !seededInDb ? (
                <button
                  type="button"
                  onClick={() => void onSeedHeritage()}
                  disabled={seeding}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-sm border border-light-primary text-light-primary hover:bg-light-surface-container-low font-label text-[12px] uppercase tracking-[1.2px] transition-colors disabled:opacity-60 cursor-pointer"
                >
                  <Database className="w-3.5 h-3.5" aria-hidden="true" />
                  {seeding ? t.seedingCatalog : t.seedCatalog}
                </button>
              ) : null}

              <button
                type="button"
                onClick={openAddModal}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-sm bg-light-primary text-light-on-primary hover:bg-brand-maroon font-label text-[12px] uppercase tracking-[1.2px] transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                {t.addOrnament}
              </button>
            </div>
          </div>
        ) : null}

        {/* Sticky Mobile Search & Horizontal Category Pills */}
        <div className="sticky top-13 sm:static z-20 bg-light-surface/95 backdrop-blur-sm -mx-3 px-3.5 py-2.5 sm:mx-0 sm:p-0 sm:bg-transparent sm:backdrop-blur-none border-b border-antique-gold/25 sm:border-b-0 flex flex-col gap-2.5 sm:gap-6">
          {/* Category Tabs */}
          <div className="w-full">
            <div
              role="tablist"
              aria-label="Collection categories"
              className="flex flex-nowrap sm:flex-wrap items-center sm:border-b border-light-outline-variant gap-2 sm:gap-1 overflow-x-auto no-scrollbar pb-0.5 sm:pb-0"
            >
              {tabs.map((tab) => {
                const selected = activeCategory === tab.key;
                return (
                  <button
                    key={tab.key}
                    role="tab"
                    id={`tab-${tab.key}`}
                    type="button"
                    aria-selected={selected}
                    aria-controls="catalog-grid"
                    onClick={() => onCategoryChange(tab.key)}
                    className={`shrink-0 whitespace-nowrap px-3.5 py-2 sm:px-6 sm:py-3 border rounded-xs sm:rounded-none transition-colors duration-150 ease-out cursor-pointer ${
                      selected
                        ? 'border-antique-gold sm:border-light-primary bg-light-surface-container-lowest text-light-primary'
                        : 'border-light-outline-variant/60 sm:border-transparent bg-light-surface-container-lowest/60 sm:bg-transparent text-light-on-surface-variant hover:text-light-on-surface'
                    }`}
                  >
                    <span className="font-label text-[11px] sm:text-[13px] leading-[16px] sm:leading-[18px] tracking-[0.8px] sm:tracking-[1.2px] tabular-nums">
                      {tab.label}{' '}
                      <span className="text-light-outline ml-0.5">{tab.count}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Search Input (16px font prevents iOS zoom while smaller placeholder stays dainty) */}
          <label className="relative flex items-center w-full">
            <span className="sr-only">{t.searchPlaceholder}</span>
            <Search
              className="w-3.5 h-3.5 sm:w-4 sm:h-4 absolute left-3 text-light-outline pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="catalog-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="w-full rounded-sm border border-antique-gold/40 sm:border-light-outline-variant bg-light-surface-container-lowest pl-9 sm:pl-11 pr-4 py-2 sm:py-3 text-[16px] sm:text-[15px] text-light-on-surface placeholder:text-[12px] sm:placeholder:text-[14px] placeholder:text-light-outline focus:border-light-primary focus:outline-none"
            />
          </label>
        </div>

        {/* Purity & Weight Luxury Filter Strip */}
        <div className="flex flex-col gap-2 py-0.5">
          {availablePurities.length > 1 ? (
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
              <span className="inline-flex items-center gap-1 shrink-0 font-label text-[10px] sm:text-[11px] uppercase tracking-[1.2px] text-light-on-surface-variant pr-1">
                <SlidersHorizontal className="w-3 h-3 text-antique-gold" aria-hidden="true" />
                {t.filterPurity}:
              </span>
              <button
                type="button"
                onClick={() => setSelectedPurity('all')}
                aria-pressed={selectedPurity === 'all'}
                className={`shrink-0 whitespace-nowrap px-2.5 py-1 rounded-xs border font-label text-[10px] sm:text-[11px] tracking-[0.6px] transition-colors cursor-pointer ${
                  selectedPurity === 'all'
                    ? 'border-light-primary bg-light-primary text-light-on-primary'
                    : 'border-light-outline-variant/80 bg-light-surface-container-lowest text-light-on-surface-variant hover:border-light-primary'
                }`}
              >
                {t.allPurities}
              </button>
              {availablePurities.map((purity) => {
                const active = selectedPurity === purity;
                return (
                  <button
                    key={purity}
                    type="button"
                    onClick={() => setSelectedPurity(purity)}
                    aria-pressed={active}
                    className={`shrink-0 whitespace-nowrap px-2.5 py-1 rounded-xs border font-label text-[10px] sm:text-[11px] tracking-[0.6px] transition-colors cursor-pointer ${
                      active
                        ? 'border-light-primary bg-light-primary text-light-on-primary'
                        : 'border-light-outline-variant/80 bg-light-surface-container-lowest text-light-on-surface-variant hover:border-light-primary'
                    }`}
                  >
                    {purity}
                  </button>
                );
              })}
            </div>
          ) : null}

          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
            <span className="inline-flex items-center gap-1 shrink-0 font-label text-[10px] sm:text-[11px] uppercase tracking-[1.2px] text-light-on-surface-variant pr-1">
              {t.filterWeight}:
            </span>
            {weightOptions.map((option) => {
              const active = selectedWeight === option.key;
              return (
                <button
                  key={option.key}
                  type="button"
                  onClick={() => setSelectedWeight(option.key)}
                  aria-pressed={active}
                  className={`shrink-0 whitespace-nowrap px-2.5 py-1 rounded-xs border font-label text-[10px] sm:text-[11px] tracking-[0.6px] tabular-nums transition-colors cursor-pointer ${
                    active
                      ? 'border-antique-gold bg-antique-gold text-light-primary font-medium'
                      : 'border-light-outline-variant/80 bg-light-surface-container-lowest text-light-on-surface-variant hover:border-light-primary'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Count, Reset & View Toggle */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 flex-wrap">
            <span className="font-label text-[10px] sm:text-[11px] leading-[14px] sm:leading-[16px] font-medium text-light-on-surface-variant uppercase tracking-[1.4px] sm:tracking-[1.2px] tabular-nums">
              {t.productsLabel(filteredOrnaments.length)}
            </span>
            {hasActiveFilters ? (
              <button
                type="button"
                onClick={resetAllFilters}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-xs border border-light-primary/40 bg-light-surface-container-low text-light-primary font-label text-[10px] uppercase tracking-[1px] hover:bg-light-primary hover:text-light-on-primary transition-colors cursor-pointer"
              >
                <X className="w-3 h-3" aria-hidden="true" />
                {t.resetFilters}
              </button>
            ) : null}
          </div>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              aria-label={t.gridView}
              aria-pressed={viewMode === 'grid'}
              className={`inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-sm border transition-colors duration-150 cursor-pointer ${
                viewMode === 'grid'
                  ? 'border-light-primary bg-light-primary text-light-on-primary'
                  : 'border-light-outline-variant bg-light-surface-container text-light-on-surface-variant hover:border-light-primary hover:text-light-primary'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              aria-label={t.listView}
              aria-pressed={viewMode === 'list'}
              className={`inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-sm border transition-colors duration-150 cursor-pointer ${
                viewMode === 'list'
                  ? 'border-light-primary bg-light-primary text-light-on-primary'
                  : 'border-light-outline-variant bg-light-surface-container text-light-on-surface-variant hover:border-light-primary hover:text-light-primary'
              }`}
            >
              <List className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Loading Skeletons */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {[0, 1, 2].map((idx) => (
              <div
                key={idx}
                className="rounded-sm border border-light-outline-variant/60 bg-light-surface-container-lowest overflow-hidden animate-pulse"
              >
                <div className="aspect-[4/3] bg-light-surface-container" />
                <div className="p-4 sm:p-6 flex flex-col gap-2.5 sm:gap-3">
                  <div className="h-4 sm:h-5 w-3/4 bg-light-surface-container rounded-xs" />
                  <div className="h-3 sm:h-3.5 w-1/2 bg-light-surface-container rounded-xs" />
                  <div className="h-8 sm:h-10 w-full bg-light-surface-container rounded-xs" />
                </div>
              </div>
            ))}
          </div>
        ) : filteredOrnaments.length > 0 ? (
          <div
            id="catalog-grid"
            role="tabpanel"
            aria-labelledby={`tab-${activeCategory}`}
            className={
              viewMode === 'grid'
                ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 items-stretch'
                : 'grid grid-cols-1 gap-4 sm:gap-5'
            }
          >
            {filteredOrnaments.map((ornament) => {
              const isList = viewMode === 'list';
              const gallery = getOrnamentGallery(ornament);
              const coverSrc = gallery[0] ?? '';
              const cartQty = getCartQuantity(ornament.id);
              return (
                <article
                  key={ornament.id}
                  className={`group rounded-sm border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden hover:border-light-primary hover:-translate-y-0.5 hover:shadow-sm transition-all duration-150 ease-out ${
                    isList
                      ? 'flex flex-col md:flex-row'
                      : 'flex flex-col justify-between h-full'
                  }`}
                >
                  {/* Image Stage */}
                  <button
                    type="button"
                    onClick={() => setSelectedOrnament(ornament)}
                    aria-label={`${t.viewDetails}: ${ornament.name}`}
                    className={`relative bg-light-surface-container overflow-hidden block text-left cursor-pointer ${
                      isList ? 'aspect-[4/3] md:w-72 md:shrink-0' : 'aspect-[4/3] w-full'
                    }`}
                  >
                    <OrnamentImage
                      src={coverSrc}
                      alt={ornament.name}
                      category={ornament.category}
                      purity={ornament.purity}
                    />
                    {!ornament.isPublished ? (
                      <span className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3 px-2 py-0.5 bg-wine-burgundy text-warm-ivory font-label text-[10px] uppercase tracking-widest rounded-xs">
                        {t.draftBadge}
                      </span>
                    ) : (
                      <span className="sm:hidden absolute top-2.5 left-2.5 px-2 py-0.5 bg-wine-burgundy/90 text-warm-ivory font-label text-[9px] uppercase tracking-[1.2px] rounded-xs">
                        {ornament.status}
                      </span>
                    )}
                    {gallery.length > 1 ? (
                      <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2 py-0.5 bg-wine-burgundy/85 text-warm-ivory font-mono-code text-[10px] tabular-nums rounded-xs">
                        <Images className="w-3 h-3" aria-hidden="true" />
                        {gallery.length}
                      </span>
                    ) : null}
                  </button>

                  {/* Metadata & Footer */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div className="p-4 sm:p-6 flex flex-col gap-1.5">
                      <div className="flex items-start justify-between gap-2 sm:gap-3">
                        <button
                          type="button"
                          onClick={() => setSelectedOrnament(ornament)}
                          className="text-left font-title text-[18px] leading-[24px] sm:text-[22px] sm:leading-[28px] font-semibold text-light-on-surface hover:text-light-primary transition-colors cursor-pointer"
                        >
                          {ornament.name}
                        </button>
                        {isAdmin && isLiveFromFirestore ? (
                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              type="button"
                              onClick={() => openEditModal(ornament)}
                              aria-label={`${t.editPiece} ${ornament.name}`}
                              className="p-1.5 rounded-sm border border-light-outline-variant/70 text-light-on-surface-variant hover:border-light-primary hover:text-light-primary transition-colors cursor-pointer"
                            >
                              <Pencil className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setDeleteTarget(ornament)}
                              aria-label={`${t.deletePiece} ${ornament.name}`}
                              className="p-1.5 rounded-sm border border-light-outline-variant/70 text-light-on-surface-variant hover:border-light-primary hover:text-light-primary transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ) : null}
                      </div>

                      <p className="font-label sm:font-body text-[11px] leading-[16px] sm:text-[13px] sm:leading-[20px] uppercase sm:normal-case tracking-[1px] sm:tracking-[0.15px] text-light-on-surface-variant tabular-nums">
                        {ornament.purity} · {ornament.weight}
                      </p>

                      <p className="font-body text-[13px] leading-[20px] sm:text-[15px] sm:leading-[24px] tracking-[0.1px] text-light-on-surface-variant pt-0.5 line-clamp-2 sm:line-clamp-none">
                        {ornament.description}
                      </p>
                    </div>

                    <footer className="px-4 py-3 sm:px-6 sm:py-4 border-t border-antique-gold/25 sm:border-light-outline-variant/60 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 sm:gap-3">
                      <span className="hidden sm:inline font-label text-[11px] leading-[16px] font-medium text-light-primary uppercase tracking-[1.2px]">
                        {ornament.status}
                      </span>

                      <div className="flex items-center gap-2 sm:gap-3 w-full sm:w-auto justify-between sm:justify-end">
                        {cartQty > 0 ? (
                          <div className="inline-flex items-center border border-light-primary rounded-sm bg-light-surface-container-low overflow-hidden flex-1 sm:flex-none justify-between sm:justify-start">
                            <button
                              type="button"
                              onClick={() => onUpdateCartQuantity(ornament.id, -1)}
                              aria-label={`Remove one ${ornament.name}`}
                              className="w-9 h-9 sm:w-7 sm:h-7 flex items-center justify-center text-light-primary hover:bg-light-primary hover:text-light-on-primary transition-colors cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={onOpenCart}
                              className="px-2 font-label text-[11px] text-light-primary uppercase tracking-[0.8px] tabular-nums whitespace-nowrap cursor-pointer"
                            >
                              {t.inBagCount(cartQty)}
                            </button>
                            <button
                              type="button"
                              onClick={() => onUpdateCartQuantity(ornament.id, 1)}
                              aria-label={`Add one more ${ornament.name}`}
                              className="w-9 h-9 sm:w-7 sm:h-7 flex items-center justify-center text-light-primary hover:bg-light-primary hover:text-light-on-primary transition-colors cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => onAddToCart(ornament)}
                            className="inline-flex items-center justify-center gap-1.5 flex-1 sm:flex-none py-2.5 px-3 sm:py-1.5 rounded-sm bg-antique-gold sm:bg-transparent border border-antique-gold sm:border-light-primary text-light-primary sm:hover:bg-light-primary sm:hover:text-light-on-primary hover:brightness-95 sm:hover:brightness-100 transition-all cursor-pointer"
                          >
                            <ShoppingBag className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span className="font-label text-[11px] leading-[16px] tracking-[1.2px] sm:tracking-[1px] font-medium uppercase whitespace-nowrap">
                              {t.addToBag}
                            </span>
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() => setSelectedOrnament(ornament)}
                          className="sm:hidden inline-flex items-center justify-center py-2.5 px-3 rounded-sm border border-light-outline-variant text-light-on-surface-variant hover:border-light-primary hover:text-light-primary font-label text-[11px] leading-[16px] tracking-[1px] uppercase whitespace-nowrap cursor-pointer"
                        >
                          {t.viewAction}
                        </button>

                        <a
                          href={buildWhatsAppEnquiryUrl(ornament)}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${t.inquireWhatsApp}: ${ornament.name}`}
                          title={t.inquireWhatsApp}
                          className="inline-flex items-center justify-center gap-1 w-9 h-9 sm:w-auto sm:h-auto sm:p-0 rounded-sm sm:rounded-none bg-light-whatsapp sm:bg-transparent text-light-on-whatsapp sm:text-light-whatsapp sm:hover:underline transition-opacity hover:opacity-90 sm:hover:opacity-100 shrink-0"
                        >
                          <MessageCircle className="w-4 h-4 sm:hidden shrink-0" aria-hidden="true" />
                          <span className="hidden sm:inline font-label text-[13px] leading-[18px] tracking-[1.5px] uppercase">
                            {t.enquireAction}
                          </span>
                          <ArrowRight className="hidden sm:inline w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    </footer>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          /* Empty Search State */
          <div className="py-12 px-6 border border-light-outline-variant/60 rounded-sm bg-light-surface-container-lowest text-center flex flex-col items-center gap-4">
            <p className="font-headline text-[26px] leading-[32px] font-medium text-light-on-surface">
              {t.emptyTitle}
            </p>
            <p className="font-body text-[13px] leading-[20px] text-light-on-surface-variant max-w-md">
              {t.emptyDescription}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              {hasActiveFilters ? (
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="px-5 py-2.5 rounded-sm border border-light-outline-variant text-light-on-surface hover:border-light-primary hover:text-light-primary font-label text-[12px] uppercase tracking-[1.3px] cursor-pointer"
                >
                  {t.resetFilters}
                </button>
              ) : null}
              <a
                href={buildWhatsAppEnquiryUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-sm bg-light-whatsapp text-light-on-whatsapp uppercase"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span className="font-label text-[13px] leading-[18px] tracking-[1.5px] uppercase">
                  {t.chatWhatsApp}
                </span>
              </a>
            </div>
          </div>
        )}
      </div>

      {/* Product Detail Modal */}
      <OrnamentDetailModal
        ornament={selectedOrnament}
        cartQuantity={selectedOrnament ? getCartQuantity(selectedOrnament.id) : 0}
        onAddToCart={onAddToCart}
        onUpdateCartQuantity={onUpdateCartQuantity}
        onOpenCart={() => {
          setSelectedOrnament(null);
          onOpenCart();
        }}
        onClose={() => setSelectedOrnament(null)}
        t={t}
      />

      {/* Owner Add / Edit Ornament Modal */}
      <OrnamentFormModal
        open={formOpen}
        editingOrnament={editingOrnament}
        defaultCategory={activeCategory}
        saving={saving}
        onClose={() => setFormOpen(false)}
        onSubmit={onSaveOrnament}
      />

      {/* In-App Delete Confirmation Modal */}
      {deleteTarget ? (
        <div
          className="fixed inset-0 z-40 bg-light-on-surface/55 backdrop-blur-[2px] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-confirm-title"
          onClick={() => setDeleteTarget(null)}
        >
          <div
            className="max-w-md w-full bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-6 flex flex-col gap-4 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3
              id="delete-confirm-title"
              className="font-headline text-[24px] text-light-primary italic"
            >
              Remove Ornament?
            </h3>
            <p className="font-body text-[14px] text-light-on-surface-variant">
              Are you sure you want to permanently remove{' '}
              <span className="text-light-on-surface font-medium">{deleteTarget.name}</span> from
              the live Firestore catalog?
            </p>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                disabled={saving}
                className="px-4 py-2 rounded-sm border border-light-outline-variant text-light-on-surface-variant hover:border-light-primary font-label text-[12px] uppercase tracking-[1.2px] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => void confirmDelete()}
                disabled={saving}
                className="px-4 py-2 rounded-sm bg-light-primary text-light-on-primary hover:bg-brand-maroon font-label text-[12px] uppercase tracking-[1.2px] disabled:opacity-60 cursor-pointer"
              >
                {saving ? 'Removing...' : 'Remove'}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}

import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
  Link2,
  Plus,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { ORNAMENT_TYPES_BY_CATEGORY } from '../data/ornamentTypes';
import type { Ornament, OrnamentCategory, OrnamentFormInput, OrnamentStatus } from '../types/ornament';
import { compressImageFile } from '../utils/imageUpload';
import {
  BLUEPRINT_CONSTRAINTS,
  getOrnamentGallery,
  isValidOrnamentImageUrl,
  validateOrnamentInput,
} from '../utils/validation';

interface OrnamentFormModalProps {
  open: boolean;
  editingOrnament: Ornament | null;
  defaultCategory: OrnamentCategory;
  saving: boolean;
  onClose: () => void;
  onSubmit: (data: OrnamentFormInput, existingId?: string) => Promise<void>;
}

type ImageInputMode = 'upload' | 'url';

const EMPTY_FORM = (category: OrnamentCategory): OrnamentFormInput => ({
  name: '',
  category,
  ornamentType: '',
  purity:
    category === 'gold'
      ? '22K BIS 916 Gold'
      : category === 'silver'
      ? '92.5% Pure Silver'
      : category === 'diamond'
      ? '18K Gold & Certified Diamond'
      : 'Pt 950 Platinum',
  weight: '',
  description: '',
  status: category === 'gold' ? 'Hallmarked 916' : 'In Stock',
  imageUrl: '',
  images: [],
  sku:
    category === 'gold'
      ? 'KG-GLD-'
      : category === 'silver'
      ? 'KG-SLV-'
      : category === 'diamond'
      ? 'KG-DIA-'
      : 'KG-PLT-',
  displayOrder: 10,
  isPublished: true,
});

export function OrnamentFormModal({
  open,
  editingOrnament,
  defaultCategory,
  saving,
  onClose,
  onSubmit,
}: OrnamentFormModalProps) {
  const [form, setForm] = useState<OrnamentFormInput>(() => EMPTY_FORM(defaultCategory));
  const [imageMode, setImageMode] = useState<ImageInputMode>('upload');
  const [urlDraft, setUrlDraft] = useState('');
  const [processingImage, setProcessingImage] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof OrnamentFormInput, string>>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const c = BLUEPRINT_CONSTRAINTS.ornament;

  useEffect(() => {
    if (!open) return;
    if (editingOrnament) {
      const gallery = getOrnamentGallery(editingOrnament);
      setForm({
        name: editingOrnament.name,
        category: editingOrnament.category,
        ornamentType: editingOrnament.ornamentType ?? '',
        purity: editingOrnament.purity,
        weight: editingOrnament.weight,
        description: editingOrnament.description,
        status: editingOrnament.status,
        imageUrl: gallery[0] ?? '',
        images: gallery,
        sku: editingOrnament.sku,
        displayOrder: editingOrnament.displayOrder,
        isPublished: editingOrnament.isPublished,
      });
      setImageMode('upload');
    } else {
      setForm(EMPTY_FORM(defaultCategory));
      setImageMode('upload');
    }
    setUrlDraft('');
    setErrors({});
    setSubmitError(null);
    setDragActive(false);
  }, [open, editingOrnament, defaultCategory]);

  if (!open) return null;

  const remainingSlots = Math.max(0, c.maxImages - form.images.length);

  const handleFilesSelected = async (fileList: FileList | null | undefined) => {
    if (!fileList || fileList.length === 0) return;
    if (remainingSlots <= 0) {
      setErrors((prev) => ({
        ...prev,
        images: `Maximum of ${c.maxImages} photographs reached. Remove a photo to add another.`,
      }));
      return;
    }

    const files = Array.from(fileList).slice(0, remainingSlots);
    setProcessingImage(true);
    setErrors((prev) => ({ ...prev, images: undefined, imageUrl: undefined }));
    setSubmitError(null);

    try {
      const uploadedUrls: string[] = [];
      for (const file of files) {
        const compressed = await compressImageFile(file);
        uploadedUrls.push(compressed.dataUrl);
      }

      setForm((prev) => {
        const merged = [...prev.images, ...uploadedUrls].slice(0, c.maxImages);
        return {
          ...prev,
          images: merged,
          imageUrl: merged[0] ?? '',
        };
      });

      if (fileList.length > remainingSlots) {
        setErrors((prev) => ({
          ...prev,
          images: `Added ${files.length} photo${files.length === 1 ? '' : 's'} (limit is ${c.maxImages} per ornament).`,
        }));
      }
    } catch (err) {
      setErrors((prev) => ({
        ...prev,
        images: err instanceof Error ? err.message : 'Unable to process selected image.',
      }));
    } finally {
      setProcessingImage(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleAddUrl = () => {
    const trimmed = urlDraft.trim();
    if (!trimmed) return;
    if (remainingSlots <= 0) {
      setErrors((prev) => ({
        ...prev,
        images: `Maximum of ${c.maxImages} photographs reached.`,
      }));
      return;
    }
    if (!isValidOrnamentImageUrl(trimmed, c.galleryImageUrlMax)) {
      setErrors((prev) => ({
        ...prev,
        images: 'Please enter a valid https:// image URL.',
      }));
      return;
    }
    setErrors((prev) => ({ ...prev, images: undefined, imageUrl: undefined }));
    setForm((prev) => {
      const merged = [...prev.images, trimmed].slice(0, c.maxImages);
      return {
        ...prev,
        images: merged,
        imageUrl: merged[0] ?? '',
      };
    });
    setUrlDraft('');
  };

  const handleRemoveImage = (index: number) => {
    setForm((prev) => {
      const next = prev.images.filter((_, i) => i !== index);
      return {
        ...prev,
        images: next,
        imageUrl: next[0] ?? '',
      };
    });
    setErrors((prev) => ({ ...prev, images: undefined, imageUrl: undefined }));
  };

  const handleMoveImage = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= form.images.length) return;
    setForm((prev) => {
      const next = [...prev.images];
      const [moved] = next.splice(index, 1);
      next.splice(target, 0, moved);
      return {
        ...prev,
        images: next,
        imageUrl: next[0] ?? '',
      };
    });
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragActive(false);
    if (event.dataTransfer.files?.length) {
      void handleFilesSelected(event.dataTransfer.files);
    }
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setSubmitError(null);

    // If the owner typed a valid HTTPS URL without clicking "Add", include it automatically
    let payloadToValidate = form;
    const pendingUrl = urlDraft.trim();
    if (
      imageMode === 'url' &&
      pendingUrl &&
      form.images.length < c.maxImages &&
      isValidOrnamentImageUrl(pendingUrl, c.galleryImageUrlMax)
    ) {
      const merged = [...form.images, pendingUrl].slice(0, c.maxImages);
      payloadToValidate = { ...form, images: merged, imageUrl: merged[0] ?? '' };
    }

    const validation = validateOrnamentInput(payloadToValidate);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    try {
      await onSubmit(validation.sanitized, editingOrnament?.id);
      onClose();
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : 'Unable to save ornament to Firestore.'
      );
    }
  };

  return (
    <div
      className="fixed inset-0 z-40 bg-light-on-surface/55 backdrop-blur-[2px] flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ornament-form-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-light-surface-container-lowest border border-light-outline-variant rounded-sm shadow-xl overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-light-outline-variant flex items-center justify-between bg-light-surface">
          <h3
            id="ornament-form-title"
            className="font-headline text-[24px] leading-[30px] text-light-primary italic"
          >
            {editingOrnament ? 'Edit Ornament' : 'Add New Ornament'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1 text-light-on-surface-variant hover:text-light-primary cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-4 max-h-[82vh] overflow-y-auto">
          {submitError ? (
            <div className="p-3 rounded-sm border border-light-primary/40 bg-light-surface-container-low text-light-primary text-sm">
              {submitError}
            </div>
          ) : null}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5 sm:col-span-2">
              <span className="font-label text-[11px] uppercase tracking-[1.2px] text-light-on-surface-variant">
                Ornament Name *
              </span>
              <input
                type="text"
                required
                minLength={c.nameMin}
                maxLength={c.nameMax}
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                placeholder="e.g., Kolhapuri Saaj Necklace"
                className="rounded-sm border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 text-[16px] sm:text-[14px] text-light-on-surface focus:border-light-primary focus:outline-none"
              />
              {errors.name ? <span className="text-xs text-light-primary">{errors.name}</span> : null}
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[11px] uppercase tracking-[1.2px] text-light-on-surface-variant">
                Collection *
              </span>
              <select
                value={form.category}
                onChange={(e) => {
                  const nextCat = e.target.value as OrnamentCategory;
                  const allowed = ORNAMENT_TYPES_BY_CATEGORY[nextCat];
                  setForm((f) => ({
                    ...f,
                    category: nextCat,
                    ornamentType:
                      f.ornamentType && allowed.includes(f.ornamentType) ? f.ornamentType : '',
                  }));
                }}
                className="rounded-sm border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 text-[16px] sm:text-[14px] text-light-on-surface focus:border-light-primary focus:outline-none"
              >
                <option value="gold">Gold</option>
                <option value="silver">Silver</option>
                <option value="diamond">Diamond</option>
                <option value="platinum">Platinum</option>
              </select>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[11px] uppercase tracking-[1.2px] text-light-on-surface-variant">
                Ornament Type
              </span>
              <select
                value={form.ornamentType ?? ''}
                onChange={(e) => setForm((f) => ({ ...f, ornamentType: e.target.value }))}
                className="rounded-sm border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 text-[16px] sm:text-[14px] text-light-on-surface focus:border-light-primary focus:outline-none"
              >
                <option value="">Auto-detect from name</option>
                {ORNAMENT_TYPES_BY_CATEGORY[form.category].map((typeLabel) => (
                  <option key={typeLabel} value={typeLabel}>
                    {typeLabel}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[11px] uppercase tracking-[1.2px] text-light-on-surface-variant">
                Availability Status *
              </span>
              <select
                value={form.status}
                onChange={(e) =>
                  setForm((f) => ({ ...f, status: e.target.value as OrnamentStatus }))
                }
                className="rounded-sm border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 text-[16px] sm:text-[14px] text-light-on-surface focus:border-light-primary focus:outline-none"
              >
                {c.statuses.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[11px] uppercase tracking-[1.2px] text-light-on-surface-variant">
                Purity / Metal *
              </span>
              <input
                type="text"
                required
                minLength={c.purityMin}
                maxLength={c.purityMax}
                value={form.purity}
                onChange={(e) => setForm((f) => ({ ...f, purity: e.target.value }))}
                placeholder="e.g., 22K BIS 916 Gold"
                className="rounded-sm border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 text-[16px] sm:text-[14px] text-light-on-surface focus:border-light-primary focus:outline-none"
              />
              {errors.purity ? (
                <span className="text-xs text-light-primary">{errors.purity}</span>
              ) : null}
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[11px] uppercase tracking-[1.2px] text-light-on-surface-variant">
                Weight *
              </span>
              <input
                type="text"
                required
                minLength={c.weightMin}
                maxLength={c.weightMax}
                value={form.weight}
                onChange={(e) => setForm((f) => ({ ...f, weight: e.target.value }))}
                placeholder="e.g., 38.6g"
                className="rounded-sm border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 text-[16px] sm:text-[14px] text-light-on-surface tabular-nums focus:border-light-primary focus:outline-none"
              />
              {errors.weight ? (
                <span className="text-xs text-light-primary">{errors.weight}</span>
              ) : null}
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[11px] uppercase tracking-[1.2px] text-light-on-surface-variant">
                Catalog SKU *
              </span>
              <input
                type="text"
                required
                minLength={c.skuMin}
                maxLength={c.skuMax}
                value={form.sku}
                onChange={(e) => setForm((f) => ({ ...f, sku: e.target.value }))}
                placeholder="KG-GLD-004"
                className="rounded-sm border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 text-[16px] sm:text-[14px] font-mono-code text-light-on-surface focus:border-light-primary focus:outline-none"
              />
              {errors.sku ? <span className="text-xs text-light-primary">{errors.sku}</span> : null}
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[11px] uppercase tracking-[1.2px] text-light-on-surface-variant">
                Display Order
              </span>
              <input
                type="number"
                min={c.displayOrderMin}
                max={c.displayOrderMax}
                value={form.displayOrder}
                onChange={(e) =>
                  setForm((f) => ({ ...f, displayOrder: Number(e.target.value) || 0 }))
                }
                className="rounded-sm border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 text-[16px] sm:text-[14px] tabular-nums text-light-on-surface focus:border-light-primary focus:outline-none"
              />
            </label>

            {/* Multi-Photo Gallery Section (Up to 6 Photos — Sideways Gallery) */}
            <div className="flex flex-col gap-2.5 sm:col-span-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="font-label text-[11px] uppercase tracking-[1.2px] text-light-on-surface-variant">
                    Ornament Photos ({form.images.length}/{c.maxImages})
                  </span>
                </div>
                <div className="inline-flex border border-light-outline-variant rounded-sm overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setImageMode('upload')}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 font-label text-[11px] uppercase tracking-[1px] transition-colors cursor-pointer ${
                      imageMode === 'upload'
                        ? 'bg-light-primary text-light-on-primary'
                        : 'bg-light-surface-container-low text-light-on-surface-variant hover:text-light-on-surface'
                    }`}
                  >
                    <Upload className="w-3 h-3" aria-hidden="true" />
                    Browse Files
                  </button>
                  <button
                    type="button"
                    onClick={() => setImageMode('url')}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 font-label text-[11px] uppercase tracking-[1px] transition-colors cursor-pointer ${
                      imageMode === 'url'
                        ? 'bg-light-primary text-light-on-primary'
                        : 'bg-light-surface-container-low text-light-on-surface-variant hover:text-light-on-surface'
                    }`}
                  >
                    <Link2 className="w-3 h-3" aria-hidden="true" />
                    HTTPS URL
                  </button>
                </div>
              </div>

              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept="image/jpeg,image/png,image/webp,image/*"
                onChange={(e) => void handleFilesSelected(e.target.files)}
                className="sr-only"
                id="ornament-photo-upload"
              />

              {/* Horizontal Preview Strip of Added Photos */}
              {form.images.length > 0 ? (
                <div className="flex items-stretch gap-2.5 overflow-x-auto pb-1.5">
                  {form.images.map((url, idx) => (
                    <div
                      key={`${idx}-${url.slice(0, 24)}`}
                      className="relative w-28 shrink-0 rounded-sm border border-light-outline-variant bg-light-surface-container overflow-hidden flex flex-col"
                    >
                      <div className="relative aspect-[4/3] w-full overflow-hidden">
                        <img
                          src={url}
                          alt={`Ornament view ${idx + 1}`}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                        {idx === 0 ? (
                          <span className="absolute top-1 left-1 px-1.5 py-0.5 bg-wine-burgundy/90 text-warm-ivory font-label text-[9px] uppercase tracking-wider rounded-xs">
                            Cover
                          </span>
                        ) : (
                          <span className="absolute top-1 left-1 px-1.5 py-0.5 bg-light-on-surface/75 text-white font-mono-code text-[9px] rounded-xs">
                            {idx + 1}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center justify-between px-1 py-1 bg-light-surface-container-lowest border-t border-light-outline-variant/60">
                        <div className="flex items-center">
                          <button
                            type="button"
                            disabled={idx === 0}
                            onClick={() => handleMoveImage(idx, -1)}
                            aria-label="Move photo left"
                            className="p-0.5 text-light-on-surface-variant hover:text-light-primary disabled:opacity-30 cursor-pointer"
                          >
                            <ChevronLeft className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            disabled={idx === form.images.length - 1}
                            onClick={() => handleMoveImage(idx, 1)}
                            aria-label="Move photo right"
                            className="p-0.5 text-light-on-surface-variant hover:text-light-primary disabled:opacity-30 cursor-pointer"
                          >
                            <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleRemoveImage(idx)}
                          aria-label={`Remove photo ${idx + 1}`}
                          className="p-0.5 text-light-on-surface-variant hover:text-light-primary cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}

                  {remainingSlots > 0 && imageMode === 'upload' ? (
                    <button
                      type="button"
                      disabled={processingImage}
                      onClick={() => fileInputRef.current?.click()}
                      className="w-24 shrink-0 rounded-sm border border-dashed border-light-outline-variant bg-light-surface hover:border-light-primary hover:bg-light-surface-container-low flex flex-col items-center justify-center gap-1.5 p-2 text-light-on-surface-variant hover:text-light-primary transition-colors cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      <span className="font-label text-[10px] uppercase tracking-wider text-center">
                        {processingImage ? 'Adding...' : 'Add More'}
                      </span>
                    </button>
                  ) : null}
                </div>
              ) : null}

              {/* Upload Dropzone or HTTPS URL Adder */}
              {imageMode === 'upload' ? (
                form.images.length === 0 || dragActive ? (
                  <div
                    onDragOver={(e) => {
                      e.preventDefault();
                      setDragActive(true);
                    }}
                    onDragLeave={() => setDragActive(false)}
                    onDrop={handleDrop}
                    className={`rounded-sm border border-dashed p-4 transition-colors ${
                      dragActive
                        ? 'border-light-primary bg-light-surface-container-low'
                        : 'border-light-outline-variant bg-light-surface'
                    }`}
                  >
                    <div className="flex flex-col items-center justify-center text-center gap-2 py-1">
                      <div className="w-10 h-10 rounded-full bg-light-surface-container flex items-center justify-center text-light-primary">
                        <ImageIcon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <div className="flex flex-col gap-0.5">
                        <p className="font-body text-[14px] text-light-on-surface">
                          {processingImage
                            ? 'Optimizing photographs for catalog...'
                            : 'Select one or multiple photos from your device'}
                        </p>
                        <p className="font-body text-[12px] text-light-on-surface-variant">
                          Up to {c.maxImages} angles · Displayed sideways when opened
                        </p>
                      </div>
                      <button
                        type="button"
                        disabled={processingImage || remainingSlots <= 0}
                        onClick={() => fileInputRef.current?.click()}
                        className="mt-1 inline-flex items-center gap-1.5 px-4 py-2 rounded-sm bg-light-primary text-light-on-primary hover:bg-brand-maroon font-label text-[11px] uppercase tracking-[1.2px] disabled:opacity-60 cursor-pointer"
                      >
                        <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                        {processingImage ? 'Optimizing...' : 'Browse from System'}
                      </button>
                    </div>
                  </div>
                ) : (
                  <div
                    onDragOver={(e) => {
                      e.preventDefault();
                      setDragActive(true);
                    }}
                    onDragLeave={() => setDragActive(false)}
                    onDrop={handleDrop}
                    className="flex items-center justify-between gap-2 px-3 py-2 rounded-sm border border-dashed border-light-outline-variant bg-light-surface text-[12px] text-light-on-surface-variant"
                  >
                    <span>
                      {remainingSlots > 0
                        ? `Drop more photos here or click Add More (${remainingSlots} slot${remainingSlots === 1 ? '' : 's'} left)`
                        : `All ${c.maxImages} photo slots filled · Displayed sideways when opened`}
                    </span>
                    {remainingSlots > 0 ? (
                      <button
                        type="button"
                        disabled={processingImage}
                        onClick={() => fileInputRef.current?.click()}
                        className="font-label text-[11px] uppercase tracking-wider text-light-primary hover:underline shrink-0 cursor-pointer"
                      >
                        {processingImage ? 'Optimizing...' : 'Browse'}
                      </button>
                    ) : null}
                  </div>
                )
              ) : (
                <div className="flex items-center gap-2">
                  <input
                    type="url"
                    maxLength={c.imageUrlHttpMax}
                    value={urlDraft}
                    onChange={(e) => setUrlDraft(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddUrl();
                      }
                    }}
                    placeholder="https://example.com/ornament-angle.jpg"
                    className="flex-1 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 text-[16px] sm:text-[14px] text-light-on-surface focus:border-light-primary focus:outline-none"
                  />
                  <button
                    type="button"
                    disabled={!urlDraft.trim() || remainingSlots <= 0}
                    onClick={handleAddUrl}
                    className="px-3.5 py-2 rounded-sm bg-light-primary text-light-on-primary hover:bg-brand-maroon font-label text-[11px] uppercase tracking-[1.2px] disabled:opacity-50 cursor-pointer shrink-0"
                  >
                    Add Photo
                  </button>
                </div>
              )}

              {errors.images || errors.imageUrl ? (
                <span className="text-xs text-light-primary">
                  {errors.images ?? errors.imageUrl}
                </span>
              ) : null}
            </div>

            <label className="flex flex-col gap-1.5 sm:col-span-2">
              <span className="font-label text-[11px] uppercase tracking-[1.2px] text-light-on-surface-variant">
                Craftsmanship Description *
              </span>
              <textarea
                rows={3}
                required
                minLength={c.descriptionMin}
                maxLength={c.descriptionMax}
                value={form.description}
                onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                placeholder="Describe metal work, motifs, and occasion..."
                className="rounded-sm border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 text-[16px] sm:text-[14px] text-light-on-surface focus:border-light-primary focus:outline-none resize-none"
              />
              {errors.description ? (
                <span className="text-xs text-light-primary">{errors.description}</span>
              ) : null}
            </label>

            <label className="inline-flex items-center gap-2.5 sm:col-span-2 cursor-pointer">
              <input
                type="checkbox"
                checked={form.isPublished}
                onChange={(e) => setForm((f) => ({ ...f, isPublished: e.target.checked }))}
                className="w-4 h-4 accent-light-primary rounded-sm"
              />
              <span className="font-body text-[14px] text-light-on-surface">
                Publish immediately to the public storefront catalog
              </span>
            </label>
          </div>

          <div className="flex items-center justify-end gap-3 pt-3 border-t border-light-outline-variant/60">
            <button
              type="button"
              onClick={onClose}
              disabled={saving || processingImage}
              className="px-4 py-2 rounded-sm border border-light-outline-variant text-light-on-surface-variant hover:border-light-primary hover:text-light-primary font-label text-[12px] uppercase tracking-[1.2px] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving || processingImage}
              className="px-5 py-2 rounded-sm bg-light-primary text-light-on-primary hover:bg-brand-maroon font-label text-[12px] uppercase tracking-[1.3px] disabled:opacity-60 cursor-pointer"
            >
              {saving ? 'Saving...' : editingOrnament ? 'Update Ornament' : 'Save to Firestore'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

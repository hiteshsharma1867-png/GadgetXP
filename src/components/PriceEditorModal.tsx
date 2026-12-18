import { FormEvent, useEffect, useState } from 'react';
import { RotateCcw, Save, Search, X } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { PriceOverrides } from '../types/store';
import { formatINR } from '../utils/currency';
import { ProductImage } from './ProductImage';

interface PriceEditorModalProps {
  isOpen: boolean;
  overrides: PriceOverrides;
  onClose: () => void;
  onSave: (nextOverrides: PriceOverrides) => void;
}

export function PriceEditorModal({
  isOpen,
  overrides,
  onClose,
  onSave,
}: PriceEditorModalProps) {
  const [draft, setDraft] = useState<PriceOverrides>(overrides);
  const [filterQuery, setFilterQuery] = useState('');

  useEffect(() => {
    if (isOpen) {
      setDraft(overrides);
      setFilterQuery('');
    }
  }, [isOpen, overrides]);

  if (!isOpen) return null;

  const normalizedQuery = filterQuery.trim().toLowerCase();
  const visibleProducts = PRODUCTS.filter(
    (p) =>
      !normalizedQuery ||
      p.name.toLowerCase().includes(normalizedQuery) ||
      p.categoryLabel.toLowerCase().includes(normalizedQuery)
  );

  const getBaseValue = (productId: string, fallback: number) =>
    draft[productId] !== undefined ? draft[productId] : fallback;

  const getEditionValue = (productId: string, editionId: string, fallback: number) => {
    const key = `${productId}:${editionId}`;
    if (draft[key] !== undefined) return draft[key];
    return getBaseValue(productId, fallback);
  };

  const handleBaseChange = (productId: string, raw: string) => {
    const parsed = Number(raw);
    if (Number.isNaN(parsed) || parsed < 0) return;
    setDraft((prev) => ({
      ...prev,
      [productId]: Math.round(parsed),
    }));
  };

  const handleEditionChange = (productId: string, editionId: string, raw: string) => {
    const parsed = Number(raw);
    if (Number.isNaN(parsed) || parsed < 0) return;
    const key = `${productId}:${editionId}`;
    setDraft((prev) => ({
      ...prev,
      [key]: Math.round(parsed),
    }));
  };

  const handleReset = () => {
    setDraft({});
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSave(draft);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-black/60 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="price-editor-title"
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

      <div className="relative z-10 w-full max-w-2xl max-h-[88vh] rounded-2xl bg-light-surface border border-light-outline-variant shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b border-light-outline-variant flex items-center justify-between gap-4">
          <div>
            <h2 id="price-editor-title" className="font-headline text-xl text-light-on-surface">
              Edit Catalog Prices
            </h2>
            <p className="text-xs text-light-on-surface-variant mt-0.5">
              Update base and edition prices in INR (₹). Changes apply immediately across the store and cart.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close price editor"
            className="w-9 h-9 rounded-full bg-light-surface-container flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-high shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Filter Bar */}
        <div className="px-6 py-3 border-b border-light-outline-variant bg-light-surface-container-low">
          <div className="relative flex items-center">
            <Search
              className="w-4 h-4 text-light-on-surface-variant absolute left-3 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={filterQuery}
              onChange={(e) => setFilterQuery(e.target.value)}
              placeholder="Filter gadgets by name or category..."
              className="w-full rounded-lg bg-light-surface border border-light-outline-variant pl-9 pr-3 py-2 text-sm text-light-on-surface focus:outline-none focus:border-brand-orange"
            />
          </div>
        </div>

        {/* Product List Form */}
        <form onSubmit={handleSubmit} className="flex-1 flex flex-col min-h-0">
          <div className="flex-1 overflow-y-auto px-6 py-4 flex flex-col gap-3">
            {visibleProducts.map((product) => {
              const baseVal = getBaseValue(product.id, product.price);
              return (
                <div
                  key={product.id}
                  className="rounded-xl border border-light-outline-variant bg-light-surface p-3.5 flex flex-col gap-3"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-11 h-11 rounded-lg bg-light-surface-container overflow-hidden shrink-0 border border-light-outline-variant">
                        <ProductImage
                          src={product.image}
                          alt={product.alt}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex flex-col min-w-0">
                        <span className="text-sm font-semibold text-light-on-surface truncate">
                          {product.name}
                        </span>
                        <span className="text-xs text-light-on-surface-variant">
                          {product.categoryLabel} · Current: {formatINR(baseVal)}
                        </span>
                      </div>
                    </div>

                    <label className="flex items-center gap-1.5 shrink-0">
                      <span className="font-mono text-sm font-semibold text-light-on-surface-variant">
                        ₹
                      </span>
                      <input
                        type="number"
                        min={1}
                        step={1}
                        value={baseVal}
                        onChange={(e) => handleBaseChange(product.id, e.target.value)}
                        aria-label={`Price for ${product.name}`}
                        className="w-24 rounded-lg border border-light-outline-variant bg-light-surface-container px-2.5 py-1.5 font-mono text-sm font-semibold text-right text-light-on-surface tabular-nums focus:outline-none focus:border-brand-orange"
                      />
                    </label>
                  </div>

                  {/* Edition Prices */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-light-outline-variant/60">
                    {product.editions.map((edition) => {
                      const edVal = getEditionValue(product.id, edition.id, baseVal);
                      return (
                        <label
                          key={edition.id}
                          className="flex items-center justify-between gap-2 rounded-lg bg-light-surface-container px-2.5 py-1.5 text-xs"
                        >
                          <span className="text-light-on-surface-variant font-medium truncate">
                            {edition.label}
                          </span>
                          <div className="flex items-center gap-1 shrink-0">
                            <span className="font-mono text-light-on-surface-variant">₹</span>
                            <input
                              type="number"
                              min={1}
                              step={1}
                              value={edVal}
                              onChange={(e) =>
                                handleEditionChange(product.id, edition.id, e.target.value)
                              }
                              aria-label={`${product.name} ${edition.label} price`}
                              className="w-20 rounded border border-light-outline-variant bg-light-surface px-2 py-1 font-mono text-xs font-semibold text-right text-light-on-surface tabular-nums focus:outline-none focus:border-brand-orange"
                            />
                          </div>
                        </label>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Footer Actions */}
          <div className="px-6 py-4 border-t border-light-outline-variant bg-light-surface flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-lg border border-light-outline-variant bg-light-surface px-4 py-2.5 text-xs sm:text-sm font-semibold text-light-on-surface hover:bg-light-surface-container transition-colors"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Reset defaults</span>
            </button>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg px-4 py-2.5 text-xs sm:text-sm font-semibold text-light-on-surface-variant hover:text-light-on-surface"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-lg bg-light-primary text-light-on-primary px-5 py-2.5 text-xs sm:text-sm font-semibold hover:bg-orange-tint hover:text-on-orange-tint transition-colors"
              >
                <Save className="w-4 h-4" aria-hidden="true" />
                <span>Save prices</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

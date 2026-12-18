import { useEffect, useRef } from 'react';
import { Pencil, Search, X } from 'lucide-react';
import { FILTER_CATEGORIES } from '../data/products';
import { CategoryId, Product } from '../types/store';
import { ProductCard } from './ProductCard';

interface CatalogViewProps {
  products: Product[];
  activeCategory: CategoryId;
  searchQuery: string;
  shouldFocusSearch: boolean;
  onSearchFocused: () => void;
  onSelectCategory: (category: CategoryId) => void;
  onSearchChange: (query: string) => void;
  onSelectProduct: (productId: string) => void;
  onAddToCart: (product: Product) => void;
  onOpenPriceEditor: () => void;
}

export function CatalogView({
  products,
  activeCategory,
  searchQuery,
  shouldFocusSearch,
  onSearchFocused,
  onSelectCategory,
  onSearchChange,
  onSelectProduct,
  onAddToCart,
  onOpenPriceEditor,
}: CatalogViewProps) {
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (shouldFocusSearch && searchInputRef.current) {
      searchInputRef.current.focus();
      onSearchFocused();
    }
  }, [shouldFocusSearch, onSearchFocused]);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredProducts = products.filter((product) => {
    const matchCategory = activeCategory === 'all' || product.category === activeCategory;
    const matchQuery =
      !normalizedQuery ||
      product.name.toLowerCase().includes(normalizedQuery) ||
      product.fullName.toLowerCase().includes(normalizedQuery) ||
      product.categoryLabel.toLowerCase().includes(normalizedQuery) ||
      product.category.toLowerCase().includes(normalizedQuery);
    return matchCategory && matchQuery;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 flex flex-col gap-6">
      {/* Page Title & Search Bar */}
      <section className="flex flex-col gap-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="font-headline text-3xl text-light-on-surface">All Gadgets</h1>
            <p className="text-sm text-light-on-surface-variant mt-1">
              Browse drones, handheld consoles, GaN chargers, study lamps, tripods, and tech gifts.
            </p>
          </div>

          <div className="relative w-full sm:w-80 lg:w-96 flex items-center">
            <Search
              className="w-4 h-4 text-light-on-surface-variant absolute left-3.5 pointer-events-none"
              aria-hidden="true"
            />
            <input
              ref={searchInputRef}
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search covers, chargers, drones, lamps..."
              className="w-full rounded-lg bg-light-surface border border-light-outline-variant pl-10 pr-9 py-2.5 text-sm text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-primary"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="absolute right-2.5 p-1 text-light-on-surface-variant hover:text-light-on-surface"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Buttons */}
        <div
          className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
          role="group"
          aria-label="Filter by category"
        >
          {FILTER_CATEGORIES.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={active}
                onClick={() => onSelectCategory(cat.id)}
                className={`shrink-0 whitespace-nowrap inline-flex items-center justify-center rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-colors duration-150 ${
                  active
                    ? 'bg-light-secondary text-light-on-secondary'
                    : 'bg-light-surface text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-high'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Result Count & Edit Prices */}
      <div className="flex items-center justify-between border-b border-light-outline-variant pb-3 gap-4">
        <span className="text-xs sm:text-sm text-light-on-surface-variant">
          Showing {filteredProducts.length} product{filteredProducts.length === 1 ? '' : 's'}
        </span>
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onOpenPriceEditor}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-on-orange-tint hover:text-brand-orange transition-colors"
          >
            <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Edit prices</span>
          </button>
          <span className="text-xs sm:text-sm font-semibold text-light-on-surface">
            In Stock Ready
          </span>
        </div>
      </div>

      {/* Responsive Product Grid */}
      {filteredProducts.length > 0 ? (
        <section className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-6 items-stretch">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              showCategory
              onSelectProduct={onSelectProduct}
              onAddToCart={onAddToCart}
            />
          ))}
        </section>
      ) : (
        <div className="rounded-2xl bg-light-surface border border-light-outline-variant p-10 text-center flex flex-col items-center gap-3">
          <p className="font-headline text-xl text-light-on-surface">No matching gadgets found</p>
          <p className="text-sm text-light-on-surface-variant max-w-md">
            Try clearing your search query or switching back to all categories to view all{' '}
            {products.length} items.
          </p>
          <button
            type="button"
            onClick={() => {
              onSelectCategory('all');
              onSearchChange('');
            }}
            className="mt-1 rounded-lg bg-light-primary text-light-on-primary px-5 py-2.5 text-sm font-semibold hover:bg-orange-tint"
          >
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
}

import { useState } from 'react';
import { Check } from 'lucide-react';
import { Product } from '../types/store';
import { formatINR } from '../utils/currency';
import { ProductImage } from './ProductImage';

interface ProductCardProps {
  product: Product;
  showCategory?: boolean;
  onSelectProduct: (productId: string) => void;
  onAddToCart: (product: Product) => void;
}

export function ProductCard({
  product,
  showCategory = false,
  onSelectProduct,
  onAddToCart,
}: ProductCardProps) {
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    onAddToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 900);
  };

  return (
    <article className="group h-full rounded-xl bg-light-surface border border-light-outline-variant p-3 sm:p-4 flex flex-col justify-between gap-3 transition-all duration-150 hover:-translate-y-0.5 hover:shadow-md">
      <button
        type="button"
        onClick={() => onSelectProduct(product.id)}
        className="flex flex-col gap-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange rounded-lg"
      >
        <div className="relative aspect-square w-full rounded-lg bg-light-surface-container overflow-hidden">
          <ProductImage
            src={product.image}
            alt={product.alt}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
          {product.badge && (
            <span className="absolute top-2.5 left-2.5 rounded-sm bg-light-primary text-light-on-primary px-2 py-0.5 text-xs font-semibold">
              {product.badge}
            </span>
          )}
        </div>

        <header className="flex flex-col gap-1">
          {showCategory && (
            <span className="text-xs text-light-on-surface-variant">{product.categoryLabel}</span>
          )}
          <h3 className="text-sm sm:text-base font-semibold text-light-on-surface line-clamp-1 group-hover:text-orange-deep transition-colors">
            {product.name}
          </h3>
          <p className="font-mono text-sm sm:text-base font-semibold text-light-on-surface tabular-nums">
            {formatINR(product.price)}
          </p>
        </header>
      </button>

      <footer>
        <button
          type="button"
          onClick={handleAdd}
          className={`w-full rounded-lg py-2.5 px-3 text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-colors duration-150 ${
            added
              ? 'bg-success text-on-success'
              : 'bg-light-primary text-light-on-primary hover:bg-orange-tint hover:text-on-orange-tint'
          }`}
        >
          {added ? (
            <>
              <Check className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Added!</span>
            </>
          ) : (
            <span>Add to cart</span>
          )}
        </button>
      </footer>
    </article>
  );
}

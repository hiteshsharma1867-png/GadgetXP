import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  BatteryCharging,
  Bolt,
  Check,
  Gamepad2,
  Gauge,
  MessageCircle,
  Ruler,
  ShieldCheck,
  Star,
  Sun,
  Video,
} from 'lucide-react';
import { getProductById } from '../data/products';
import { CategoryId, Product, ProductEdition, ProductSpec } from '../types/store';
import { formatINR } from '../utils/currency';
import { ProductImage } from './ProductImage';

interface ProductDetailViewProps {
  products: Product[];
  product: Product;
  onBackToCatalog: (category?: CategoryId) => void;
  onNavigateHome: () => void;
  onSelectProduct: (productId: string) => void;
  onAddToCartItem: (item: { id: string; name: string; price: number; image: string }) => void;
  onOpenWhatsApp: (message: string) => void;
}

function SpecIcon({ icon }: { icon: ProductSpec['icon'] }) {
  const cls = 'w-5 h-5 text-orange-deep';
  switch (icon) {
    case 'camera':
      return <Video className={cls} aria-hidden="true" />;
    case 'battery':
      return <BatteryCharging className={cls} aria-hidden="true" />;
    case 'speed':
      return <Gauge className={cls} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case 'bolt':
      return <Bolt className={cls} aria-hidden="true" />;
    case 'gamepad':
      return <Gamepad2 className={cls} aria-hidden="true" />;
    case 'sun':
      return <Sun className={cls} aria-hidden="true" />;
    case 'ruler':
      return <Ruler className={cls} aria-hidden="true" />;
  }
}

export function ProductDetailView({
  products,
  product,
  onBackToCatalog,
  onNavigateHome,
  onSelectProduct,
  onAddToCartItem,
  onOpenWhatsApp,
}: ProductDetailViewProps) {
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedEdition, setSelectedEdition] = useState<ProductEdition>(product.editions[0]);
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    setActiveImageIdx(0);
    setSelectedEdition(product.editions[0]);
    setAddedFeedback(false);
  }, [product]);

  const activeImage = product.gallery[activeImageIdx] || product.image;
  const pairedProducts = product.pairWithIds.map((id) => getProductById(id, products));

  const handleAddToCart = () => {
    onAddToCartItem({
      id: `${product.id}-${selectedEdition.id}`,
      name: selectedEdition.cartName,
      price: selectedEdition.price,
      image: product.image,
    });
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 900);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 flex flex-col gap-8">
      {/* Website Breadcrumb & Back Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-light-outline-variant pb-4">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs sm:text-sm text-light-on-surface-variant">
          <button
            type="button"
            onClick={onNavigateHome}
            className="hover:text-light-on-surface hover:underline"
          >
            Home
          </button>
          <span aria-hidden="true">/</span>
          <button
            type="button"
            onClick={() => onBackToCatalog('all')}
            className="hover:text-light-on-surface hover:underline"
          >
            Shop
          </button>
          <span aria-hidden="true">/</span>
          <button
            type="button"
            onClick={() => onBackToCatalog(product.category)}
            className="hover:text-light-on-surface hover:underline"
          >
            {product.categoryLabel}
          </button>
          <span aria-hidden="true">/</span>
          <span className="font-semibold text-light-on-surface truncate max-w-[180px] sm:max-w-xs">
            {product.name}
          </span>
        </nav>

        <button
          type="button"
          onClick={() => onBackToCatalog('all')}
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-light-on-surface hover:text-orange-deep transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to catalog</span>
        </button>
      </div>

      {/* Main 2-Column Website PDP Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Column: Product Gallery */}
        <section className="lg:col-span-6 lg:sticky lg:top-28 flex flex-col gap-3">
          <div className="relative aspect-square w-full rounded-2xl bg-light-surface border border-light-outline-variant overflow-hidden">
            <ProductImage
              src={activeImage}
              alt={product.alt}
              className="w-full h-full object-cover"
            />
            <span className="absolute top-4 left-4 inline-flex items-center rounded-sm bg-success text-on-success px-2.5 py-1 text-xs font-semibold">
              In Stock
            </span>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {product.gallery.map((thumbUrl, idx) => {
              const isSelected = idx === activeImageIdx;
              return (
                <button
                  key={`${product.id}-thumb-${idx}`}
                  type="button"
                  onClick={() => setActiveImageIdx(idx)}
                  aria-label={`View image ${idx + 1} of ${product.name}`}
                  className={`aspect-video rounded-lg bg-light-surface-container overflow-hidden transition-all duration-150 ${
                    isSelected
                      ? 'border-2 border-light-primary ring-1 ring-light-primary/30'
                      : 'border border-light-outline-variant hover:border-light-outline'
                  }`}
                >
                  <ProductImage
                    src={thumbUrl}
                    alt={`${product.name} view ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              );
            })}
          </div>
        </section>

        {/* Right Column: Contiguous Purchase Module, Specs & Pair With */}
        <div className="lg:col-span-6 flex flex-col gap-8">
          {/* Title, Rating, Price & Description */}
          <section className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold tracking-wider text-on-orange-tint uppercase">
                {product.categoryLabel} · GADGETXP
              </span>
              <div className="flex items-center gap-1.5">
                <Star
                  className="w-4 h-4 text-brand-orange fill-brand-orange"
                  aria-hidden="true"
                />
                <span className="font-mono text-xs font-medium text-light-on-surface tabular-nums">
                  {product.rating} ({product.reviewsCount})
                </span>
              </div>
            </div>

            <h1 className="font-headline text-3xl sm:text-4xl text-light-on-surface text-balance">
              {product.fullName}
            </h1>

            <div className="flex items-baseline gap-3">
              <span className="font-mono text-2xl font-semibold text-light-on-surface tabular-nums">
                {formatINR(selectedEdition.price)}
              </span>
              <span className="text-xs text-light-on-surface-variant">
                Inclusive of all taxes · Free local dispatch
              </span>
            </div>

            <p className="text-sm sm:text-base text-light-on-surface-variant leading-relaxed text-pretty pt-1">
              {product.description}
            </p>
          </section>

          {/* Edition Selector */}
          <section className="flex flex-col gap-2.5">
            <span className="text-sm font-semibold text-light-on-surface">Choose Edition</span>
            <div className="grid grid-cols-2 gap-3">
              {product.editions.map((edition) => {
                const active = selectedEdition.id === edition.id;
                return (
                  <button
                    key={edition.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedEdition(edition)}
                    className={`rounded-xl p-3.5 flex flex-col items-start gap-1 text-left transition-colors duration-150 ${
                      active
                        ? 'bg-light-secondary text-light-on-secondary'
                        : 'bg-light-surface text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container'
                    }`}
                  >
                    <span className="text-sm font-semibold">{edition.label}</span>
                    <span
                      className={`font-mono text-xs tabular-nums ${
                        active ? 'text-neutral-300' : 'text-light-on-surface-variant'
                      }`}
                    >
                      {formatINR(edition.price)}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Primary Purchase Actions */}
          <section className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={handleAddToCart}
              className={`inline-flex items-center justify-center gap-2 rounded-lg py-3.5 px-5 text-sm font-semibold transition-colors duration-150 ${
                addedFeedback
                  ? 'bg-success text-on-success'
                  : 'bg-light-primary text-light-on-primary hover:bg-orange-tint hover:text-on-orange-tint'
              }`}
            >
              {addedFeedback ? (
                <>
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>Added to cart!</span>
                </>
              ) : (
                <span>Add to cart</span>
              )}
            </button>

            <button
              type="button"
              onClick={() =>
                onOpenWhatsApp(
                  `Hi GadgetXP! I want to order ${selectedEdition.cartName} (${formatINR(
                    selectedEdition.price
                  )}).`
                )
              }
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-success text-on-success py-3.5 px-5 text-sm font-semibold transition-opacity duration-150 hover:opacity-90"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Order on WhatsApp</span>
            </button>
          </section>

          {/* Key Specs 2x2 Grid */}
          <section className="flex flex-col gap-3">
            <h2 className="font-headline text-xl text-light-on-surface">Key Specs</h2>
            <div className="grid grid-cols-2 gap-3">
              {product.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="rounded-xl bg-light-surface border border-light-outline-variant p-4 flex flex-col gap-1.5"
                >
                  <SpecIcon icon={spec.icon} />
                  <span className="text-xs font-semibold text-light-on-surface-variant">
                    {spec.label}
                  </span>
                  <span className="font-mono text-sm sm:text-base font-semibold text-light-on-surface">
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Pair With */}
          <section className="flex flex-col gap-3">
            <h2 className="font-headline text-xl text-light-on-surface">Pair With</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {pairedProducts.map((paired) => (
                <button
                  key={paired.id}
                  type="button"
                  onClick={() => onSelectProduct(paired.id)}
                  className="rounded-xl bg-light-surface border border-light-outline-variant p-3 flex items-center gap-3 text-left hover:bg-light-surface-container-low hover:border-light-outline transition-colors duration-150"
                >
                  <div className="w-14 h-14 rounded-lg bg-light-surface-container overflow-hidden shrink-0">
                    <ProductImage
                      src={paired.image}
                      alt={paired.alt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="text-sm font-semibold text-light-on-surface truncate">
                      {paired.name}
                    </span>
                    <span className="font-mono text-xs text-light-on-surface-variant tabular-nums">
                      {formatINR(paired.price)}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

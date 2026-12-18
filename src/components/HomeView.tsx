import {
  ArrowRight,
  Bolt,
  Camera,
  Gamepad2,
  LampDesk,
  Lightbulb,
  MessageCircle,
  Plane,
  Smartphone,
  Wrench,
} from 'lucide-react';
import { HERO_IMAGE_URL } from '../data/products';
import { CategoryId, Product } from '../types/store';
import { ProductCard } from './ProductCard';
import { ProductImage } from './ProductImage';

interface HomeViewProps {
  products: Product[];
  onNavigateCatalog: (category?: CategoryId) => void;
  onSelectProduct: (productId: string) => void;
  onAddToCart: (product: Product) => void;
  onOpenWhatsApp: (message: string) => void;
}

const HOME_CATEGORIES: {
  id: CategoryId | 'repair';
  label: string;
  icon: typeof Smartphone;
}[] = [
  { id: 'covers', label: 'Covers', icon: Smartphone },
  { id: 'chargers', label: 'Chargers', icon: Bolt },
  { id: 'drones', label: 'Drones', icon: Plane },
  { id: 'gaming', label: 'Gaming', icon: Gamepad2 },
  { id: 'lights', label: 'Lights', icon: Lightbulb },
  { id: 'lights', label: 'Lamps', icon: LampDesk },
  { id: 'tripods', label: 'Tripods', icon: Camera },
  { id: 'repair', label: 'Repair', icon: Wrench },
];

export function HomeView({
  products,
  onNavigateCatalog,
  onSelectProduct,
  onAddToCart,
  onOpenWhatsApp,
}: HomeViewProps) {
  const trendingProducts = products.filter((p) => p.trending);

  const handleCategoryClick = (id: CategoryId | 'repair') => {
    if (id === 'repair') {
      const el = document.getElementById('services');
      el?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    onNavigateCatalog(id);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 flex flex-col gap-12 sm:gap-16">
      {/* Split-Column Website Hero Banner */}
      <section className="rounded-2xl bg-light-surface border border-light-outline-variant overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-6 p-6 sm:p-10 lg:p-12 flex flex-col justify-center gap-6">
          <div className="flex flex-col gap-3">
            <span className="inline-flex w-fit items-center rounded-sm bg-orange-tint text-on-orange-tint px-2.5 py-1 text-xs font-semibold">
              New Drop
            </span>
            <h1 className="font-headline text-3xl sm:text-4xl lg:text-5xl text-light-on-surface leading-[1.08] tracking-tight text-balance">
              Upgrade Your Everyday Tech
            </h1>
            <p className="text-sm sm:text-base text-light-on-surface-variant leading-relaxed max-w-xl text-pretty">
              Covers, GaN chargers, 4K pocket drones, gaming consoles, study lamps, and
              tripods—order online or directly on WhatsApp.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigateCatalog('all')}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-light-primary text-light-on-primary px-6 py-3 text-sm font-semibold transition-colors duration-150 hover:bg-orange-tint hover:text-on-orange-tint whitespace-nowrap"
            >
              <span>Shop gadgets</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() =>
                onOpenWhatsApp('Hi GadgetXP! I want to inquire about your latest gadgets.')
              }
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-success text-on-success px-6 py-3 text-sm font-semibold transition-opacity duration-150 hover:opacity-90 whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 relative aspect-video lg:aspect-auto lg:h-[380px] xl:h-[420px] bg-light-surface-container-high overflow-hidden order-first lg:order-last">
          <ProductImage
            src={HERO_IMAGE_URL}
            alt="Foldable 4K drone, smartphone, and fast charger on a studio desk"
          className="w-full h-full object-cover object-center"
          />
        </div>
      </section>

      {/* Shop by Category */}
      <section className="flex flex-col gap-5">
        <div className="flex items-center justify-between">
          <h2 className="font-headline text-2xl text-light-on-surface">Shop by Category</h2>
          <button
            type="button"
            onClick={() => onNavigateCatalog('all')}
            className="text-sm font-semibold text-on-orange-tint underline underline-offset-4 hover:text-brand-orange transition-colors"
          >
            View all
          </button>
        </div>

        <div className="grid grid-cols-4 lg:grid-cols-8 gap-2.5 sm:gap-4">
          {HOME_CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            return (
              <button
                key={cat.label}
                type="button"
                onClick={() => handleCategoryClick(cat.id)}
                className="rounded-xl bg-light-surface border border-light-outline-variant p-3.5 sm:p-4 flex flex-col items-center justify-center gap-2 text-center hover:bg-orange-tint hover:border-brand-orange/40 transition-colors duration-150"
              >
                <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-light-on-surface" aria-hidden="true" />
                <span className="text-xs sm:text-sm font-semibold text-light-on-surface whitespace-nowrap">
                  {cat.label}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Trending Now */}
      <section className="flex flex-col gap-5">
        <div className="flex items-center justify-between">
          <h2 className="font-headline text-2xl text-light-on-surface">Trending Now</h2>
          <button
            type="button"
            onClick={() => onNavigateCatalog('all')}
            className="text-sm font-semibold text-on-orange-tint underline underline-offset-4 hover:text-brand-orange transition-colors"
          >
            See all {products.length}
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6 items-stretch">
          {trendingProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelectProduct={onSelectProduct}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      </section>

      {/* Repairing & Gift Items Banner */}
      <section id="services" className="scroll-mt-28">
        <article className="rounded-2xl bg-brand-black text-on-brand-black p-6 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start gap-4 max-w-2xl">
            <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
              <Wrench className="w-6 h-6 text-brand-orange" aria-hidden="true" />
            </div>
            <div className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold tracking-wider text-brand-orange uppercase">
                Repairing & Gift Items
              </span>
              <h2 className="font-headline text-2xl sm:text-3xl text-on-brand-black">
                Need a Quick Fix or Tech Gift?
              </h2>
              <p className="text-sm sm:text-base text-light-outline-variant leading-relaxed">
                Same-day mobile repairing and custom tech gift boxes—message us directly on
                WhatsApp for instant quotes.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              onOpenWhatsApp(
                'Hi GadgetXP! I need help with mobile repairing / custom tech gift items.'
              )
            }
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-light-primary text-light-on-primary py-3.5 px-6 text-sm font-semibold transition-colors duration-150 hover:bg-orange-tint hover:text-on-orange-tint whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>Chat on WhatsApp</span>
          </button>
        </article>
      </section>
    </div>
  );
}

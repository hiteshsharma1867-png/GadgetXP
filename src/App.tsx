import { useEffect, useMemo, useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import {
  IMAGES,
  PRODUCTS,
  applyPriceOverrides,
  getProductById,
} from './data/products';
import {
  AppView,
  CartItem,
  CategoryId,
  OrderRecord,
  PriceOverrides,
  Product,
} from './types/store';
import { formatINR } from './utils/currency';
import { CartDrawer } from './components/CartDrawer';
import { CatalogView } from './components/CatalogView';
import { CheckoutModal } from './components/CheckoutModal';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { PriceEditorModal } from './components/PriceEditorModal';
import { ProductDetailView } from './components/ProductDetailView';
import { WhatsAppModal } from './components/WhatsAppModal';

const CART_STORAGE_KEY = 'gadgetxp_cart_inr';
const ORDERS_STORAGE_KEY = 'gadgetxp_orders_inr';
const PRICES_STORAGE_KEY = 'gadgetxp_custom_prices_inr';

const DEFAULT_CART: CartItem[] = [
  {
    id: 's26-brushless-drone',
    name: 'S26 Brushless Drone',
    price: 1000,
    qty: 1,
    image: IMAGES.s26,
  },
  {
    id: 'x9-handheld-console',
    name: 'X9 Handheld Console',
    price: 1000,
    qty: 1,
    image: IMAGES.x9,
  },
];

function loadInitialCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return DEFAULT_CART;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : DEFAULT_CART;
  } catch {
    return DEFAULT_CART;
  }
}

function loadPriceOverrides(): PriceOverrides {
  try {
    const raw = localStorage.getItem(PRICES_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export default function App() {
  const [currentView, setCurrentView] = useState<AppView>('home');
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [shouldFocusSearch, setShouldFocusSearch] = useState(false);
  const [selectedProductId, setSelectedProductId] = useState<string>('s26-brushless-drone');

  const [priceOverrides, setPriceOverrides] = useState<PriceOverrides>(loadPriceOverrides);
  const [cart, setCart] = useState<CartItem[]>(loadInitialCart);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isPriceEditorOpen, setIsPriceEditorOpen] = useState(false);
  const [whatsAppMessage, setWhatsAppMessage] = useState<string | null>(null);

  const products = useMemo(
    () => applyPriceOverrides(PRODUCTS, priceOverrides),
    [priceOverrides]
  );

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(PRICES_STORAGE_KEY, JSON.stringify(priceOverrides));
    } catch {
      // Ignore storage errors
    }
  }, [priceOverrides]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateHome = () => {
    setCurrentView('home');
    scrollToTop();
  };

  const handleNavigateCatalog = (category: CategoryId = 'all', focusSearch = false) => {
    setActiveCategory(category);
    setShouldFocusSearch(focusSearch);
    setCurrentView('catalog');
    scrollToTop();
  };

  const handleNavigateServices = () => {
    setCurrentView('home');
    setTimeout(() => {
      document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  const handleSelectProduct = (productId: string) => {
    setSelectedProductId(productId);
    setCurrentView('detail');
    scrollToTop();
  };

  const addCartItem = (incoming: { id: string; name: string; price: number; image?: string }) => {
    setCart((prev) => {
      const existingIdx = prev.findIndex((i) => i.name === incoming.name);
      if (existingIdx >= 0) {
        return prev.map((item, idx) =>
          idx === existingIdx
            ? { ...item, qty: item.qty + 1, price: incoming.price }
            : item
        );
      }
      return [
        ...prev,
        {
          id: incoming.id,
          name: incoming.name,
          price: incoming.price,
          qty: 1,
          image: incoming.image,
        },
      ];
    });
  };

  const handleAddProductToCart = (product: Product) => {
    addCartItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    });
  };

  const handleSavePriceOverrides = (nextOverrides: PriceOverrides) => {
    setPriceOverrides(nextOverrides);
    const updatedProducts = applyPriceOverrides(PRODUCTS, nextOverrides);
    setCart((prevCart) =>
      prevCart.map((item) => {
        const directProduct = updatedProducts.find(
          (p) => p.id === item.id || p.name === item.name
        );
        if (directProduct) {
          return { ...item, price: directProduct.price };
        }
        for (const p of updatedProducts) {
          const matchedEdition = p.editions.find(
            (ed) => `${p.id}-${ed.id}` === item.id || ed.cartName === item.name
          );
          if (matchedEdition) {
            return { ...item, price: matchedEdition.price };
          }
        }
        return item;
      })
    );
  };

  const handleUpdateQty = (index: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((item, idx) => (idx === index ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const handleRemoveItem = (index: number) => {
    setCart((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleOrderCartWhatsApp = () => {
    const lines = cart
      .map((i) => `${i.qty}x ${i.name} (${formatINR(i.price * i.qty)})`)
      .join(', ');
    setIsCartOpen(false);
    setWhatsAppMessage(`Hi GadgetXP! I'd like to order: ${lines || 'Gadgets'}`);
  };

  const handleOrderConfirmed = (order: OrderRecord) => {
    try {
      const raw = localStorage.getItem(ORDERS_STORAGE_KEY);
      const existing: OrderRecord[] = raw ? JSON.parse(raw) : [];
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify([order, ...existing]));
    } catch {
      // Ignore storage errors
    }
    setCart([]);
  };

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const selectedProduct = getProductById(selectedProductId, products);

  return (
    <div className="min-h-screen flex flex-col bg-light-surface-container text-light-on-surface">
      <Header
        currentView={currentView}
        activeCategory={activeCategory}
        cartCount={cartCount}
        onNavigateHome={handleNavigateHome}
        onNavigateCatalog={handleNavigateCatalog}
        onNavigateServices={handleNavigateServices}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main className="flex-1">
        {currentView === 'home' && (
          <HomeView
            products={products}
            onNavigateCatalog={(cat) => handleNavigateCatalog(cat || 'all')}
            onSelectProduct={handleSelectProduct}
            onAddToCart={handleAddProductToCart}
            onOpenWhatsApp={(msg) => setWhatsAppMessage(msg)}
          />
        )}

        {currentView === 'catalog' && (
          <CatalogView
            products={products}
            activeCategory={activeCategory}
            searchQuery={searchQuery}
            shouldFocusSearch={shouldFocusSearch}
            onSearchFocused={() => setShouldFocusSearch(false)}
            onSelectCategory={setActiveCategory}
            onSearchChange={setSearchQuery}
            onSelectProduct={handleSelectProduct}
            onAddToCart={handleAddProductToCart}
            onOpenPriceEditor={() => setIsPriceEditorOpen(true)}
          />
        )}

        {currentView === 'detail' && (
          <ProductDetailView
            products={products}
            product={selectedProduct}
            onBackToCatalog={(cat) => handleNavigateCatalog(cat || 'all')}
            onNavigateHome={handleNavigateHome}
            onSelectProduct={handleSelectProduct}
            onAddToCartItem={addCartItem}
            onOpenWhatsApp={(msg) => setWhatsAppMessage(msg)}
          />
        )}
      </main>

      <Footer
        onNavigateHome={handleNavigateHome}
        onNavigateCatalog={(cat) => handleNavigateCatalog(cat || 'all')}
        onOpenWhatsApp={(msg) => setWhatsAppMessage(msg)}
        onOpenPriceEditor={() => setIsPriceEditorOpen(true)}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onProceedCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
        onOrderWhatsApp={handleOrderCartWhatsApp}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        items={cart}
        onClose={() => setIsCheckoutOpen(false)}
        onOrderConfirmed={handleOrderConfirmed}
      />

      <PriceEditorModal
        isOpen={isPriceEditorOpen}
        overrides={priceOverrides}
        onClose={() => setIsPriceEditorOpen(false)}
        onSave={handleSavePriceOverrides}
      />

      <WhatsAppModal
        isOpen={whatsAppMessage !== null}
        initialMessage={whatsAppMessage || ''}
        onClose={() => setWhatsAppMessage(null)}
      />
      <Analytics />
    </div>
  );
}

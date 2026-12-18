import { MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { CartItem } from '../types/store';
import { formatINR } from '../utils/currency';
import { ProductImage } from './ProductImage';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (index: number, delta: number) => void;
  onRemoveItem: (index: number) => void;
  onProceedCheckout: () => void;
  onOrderWhatsApp: () => void;
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onProceedCheckout,
  onOrderWhatsApp,
}: CartDrawerProps) {
  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-brand-black/60 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

      <div className="relative z-10 w-full max-w-md h-full bg-light-surface border-l border-light-outline-variant flex flex-col justify-between shadow-2xl">
        {/* Drawer Header */}
        <div className="px-5 py-4 border-b border-light-outline-variant flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-brand-orange" aria-hidden="true" />
            <h2 id="cart-drawer-title" className="font-headline text-xl text-light-on-surface">
              Your Cart
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart"
            className="w-9 h-9 rounded-full bg-light-surface-container flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-high transition-colors"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Cart Items List */}
        <div className="flex-1 overflow-y-auto px-5 py-4 flex flex-col gap-3">
          {items.length === 0 ? (
            <div className="my-auto text-center py-12 flex flex-col items-center gap-2">
              <ShoppingBag className="w-10 h-10 text-light-outline" aria-hidden="true" />
              <p className="text-base font-semibold text-light-on-surface">Your cart is empty</p>
              <p className="text-sm text-light-on-surface-variant max-w-xs">
                Add drones, consoles, chargers, or lamps from the catalog to get started.
              </p>
            </div>
          ) : (
            items.map((item, idx) => (
              <div
                key={`${item.id}-${idx}`}
                className="rounded-xl bg-light-surface-container p-3 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  {item.image && (
                    <div className="w-14 h-14 rounded-lg bg-light-surface overflow-hidden shrink-0 border border-light-outline-variant">
                      <ProductImage
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <div className="flex flex-col min-w-0">
                    <span className="text-sm font-semibold text-light-on-surface truncate">
                      {item.name}
                    </span>
                    <span className="font-mono text-xs text-light-on-surface-variant tabular-nums">
                      {formatINR(item.price)} each
                    </span>
                    <div className="flex items-center gap-1.5 mt-1.5">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(idx, -1)}
                        aria-label={`Decrease quantity of ${item.name}`}
                        className="w-7 h-7 rounded bg-light-surface border border-light-outline-variant flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-high"
                      >
                        <Minus className="w-3 h-3" aria-hidden="true" />
                      </button>
                      <span className="font-mono text-xs font-semibold w-6 text-center tabular-nums">
                        {item.qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(idx, 1)}
                        aria-label={`Increase quantity of ${item.name}`}
                        className="w-7 h-7 rounded bg-light-surface border border-light-outline-variant flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-high"
                      >
                        <Plus className="w-3 h-3" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-2 shrink-0">
                  <span className="font-mono text-sm font-semibold text-light-on-surface tabular-nums">
                    {formatINR(item.price * item.qty)}
                  </span>
                  <button
                    type="button"
                    onClick={() => onRemoveItem(idx)}
                    aria-label={`Remove ${item.name}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-error hover:underline"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Remove</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Drawer Footer */}
        <div className="border-t border-light-outline-variant px-5 py-4 bg-light-surface flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <span className="text-base font-semibold text-light-on-surface">Subtotal</span>
            <span className="font-mono text-lg font-semibold text-light-on-surface tabular-nums">
              {formatINR(subtotal)}
            </span>
          </div>

          <button
            type="button"
            disabled={items.length === 0}
            onClick={onProceedCheckout}
            className="w-full rounded-lg bg-light-primary text-light-on-primary py-3 text-sm font-semibold hover:bg-orange-tint hover:text-on-orange-tint transition-colors disabled:opacity-45 disabled:cursor-not-allowed"
          >
            Proceed to checkout
          </button>

          <button
            type="button"
            onClick={onOrderWhatsApp}
            className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-success text-on-success py-3 text-sm font-semibold hover:opacity-90 transition-opacity"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>Order cart on WhatsApp</span>
          </button>
        </div>
      </div>
    </div>
  );
}

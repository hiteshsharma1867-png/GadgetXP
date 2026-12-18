import { FormEvent, useState } from 'react';
import { CheckCircle2, CreditCard, Truck, X } from 'lucide-react';
import { CartItem, OrderRecord } from '../types/store';
import { formatINR } from '../utils/currency';

interface CheckoutModalProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onOrderConfirmed: (order: OrderRecord) => void;
}

export function CheckoutModal({
  isOpen,
  items,
  onClose,
  onOrderConfirmed,
}: CheckoutModalProps) {
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'cod'>('upi');
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim() || !address.trim() || !postalCode.trim()) {
      setErrorMsg('Please fill in your name, phone number, delivery address, and postal code.');
      return;
    }

    const order: OrderRecord = {
      orderId: `GXP-${Math.floor(1000 + Math.random() * 9000)}`,
      customerName: customerName.trim(),
      phone: phone.trim(),
      address: address.trim(),
      postalCode: postalCode.trim(),
      paymentMethod,
      items: [...items],
      total: subtotal,
      createdAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };

    setConfirmedOrder(order);
    setErrorMsg('');
    onOrderConfirmed(order);
  };

  const handleClose = () => {
    setConfirmedOrder(null);
    setErrorMsg('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-black/60 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-modal-title"
    >
      <div className="fixed inset-0" onClick={handleClose} aria-hidden="true" />

      <div className="relative z-10 w-full max-w-lg rounded-2xl bg-light-surface border border-light-outline-variant shadow-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-light-outline-variant flex items-center justify-between">
          <h2 id="checkout-modal-title" className="font-headline text-xl text-light-on-surface">
            {confirmedOrder ? 'Order Confirmed' : 'Complete Your Order'}
          </h2>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close checkout"
            className="w-9 h-9 rounded-full bg-light-surface-container flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-high"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {confirmedOrder ? (
          <div className="p-6 flex flex-col gap-5">
            <div className="rounded-xl bg-success/10 border border-success/30 p-4 flex items-start gap-3">
              <CheckCircle2 className="w-6 h-6 text-success shrink-0 mt-0.5" aria-hidden="true" />
              <div className="flex flex-col gap-0.5">
                <span className="text-sm font-semibold text-light-on-surface">
                  Order #{confirmedOrder.orderId} Confirmed — Preparing Shipment
                </span>
                <span className="text-xs text-light-on-surface-variant">
                  Placed on {confirmedOrder.createdAt} ·{' '}
                  {confirmedOrder.paymentMethod === 'cod'
                    ? 'Cash on Delivery'
                    : 'UPI / Instant Pay'}
                </span>
              </div>
            </div>

            <div className="rounded-xl bg-light-surface-container p-4 flex flex-col gap-2 text-sm">
              <div className="flex justify-between text-light-on-surface-variant">
                <span>Delivering to</span>
                <span className="font-semibold text-light-on-surface">
                  {confirmedOrder.customerName}
                </span>
              </div>
              <div className="flex justify-between text-light-on-surface-variant">
                <span>Address</span>
                <span className="text-right text-light-on-surface max-w-[65%]">
                  {confirmedOrder.address}, {confirmedOrder.postalCode}
                </span>
              </div>
              <div className="border-t border-light-outline-variant my-1 pt-2 flex justify-between font-semibold text-light-on-surface">
                <span>Total Paid / Due</span>
                <span className="font-mono tabular-nums">{formatINR(confirmedOrder.total)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleClose}
              className="w-full rounded-lg bg-brand-black text-white py-3 text-sm font-semibold hover:bg-light-on-surface-variant transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-4 max-h-[82vh] overflow-y-auto">
            <div className="rounded-xl bg-light-surface-container p-3.5 flex items-center justify-between text-sm">
              <span className="text-light-on-surface-variant">
                {items.reduce((s, i) => s + i.qty, 0)} item(s) · Free Delivery
              </span>
              <span className="font-mono text-base font-semibold text-light-on-surface tabular-nums">
                {formatINR(subtotal)}
              </span>
            </div>

            {errorMsg && (
              <p className="rounded-lg bg-error/10 text-error px-3 py-2 text-xs font-semibold">
                {errorMsg}
              </p>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="flex flex-col gap-1 text-xs font-semibold text-light-on-surface">
                Full Name
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Aarav Sharma"
                  className="rounded-lg border border-light-outline-variant bg-light-surface px-3 py-2.5 text-sm font-normal focus:outline-none focus:border-brand-orange"
                />
              </label>

              <label className="flex flex-col gap-1 text-xs font-semibold text-light-on-surface">
                Phone / WhatsApp
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="rounded-lg border border-light-outline-variant bg-light-surface px-3 py-2.5 text-sm font-normal focus:outline-none focus:border-brand-orange"
                />
              </label>
            </div>

            <label className="flex flex-col gap-1 text-xs font-semibold text-light-on-surface">
              Delivery Address
              <input
                type="text"
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Flat 402, Tech Park Residency, MG Road"
                className="rounded-lg border border-light-outline-variant bg-light-surface px-3 py-2.5 text-sm font-normal focus:outline-none focus:border-brand-orange"
              />
            </label>

            <label className="flex flex-col gap-1 text-xs font-semibold text-light-on-surface">
              PIN / Postal Code
              <input
                type="text"
                required
                value={postalCode}
                onChange={(e) => setPostalCode(e.target.value)}
                placeholder="400001"
                className="rounded-lg border border-light-outline-variant bg-light-surface px-3 py-2.5 text-sm font-normal focus:outline-none focus:border-brand-orange"
              />
            </label>

            <div className="flex flex-col gap-2">
              <span className="text-xs font-semibold text-light-on-surface">Payment Method</span>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('upi')}
                  className={`rounded-xl p-3 border text-left flex items-center gap-2.5 transition-colors ${
                    paymentMethod === 'upi'
                      ? 'bg-light-secondary text-light-on-secondary border-light-secondary'
                      : 'bg-light-surface border-light-outline-variant text-light-on-surface hover:bg-light-surface-container'
                  }`}
                >
                  <CreditCard className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="text-xs font-semibold">UPI / Card</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('cod')}
                  className={`rounded-xl p-3 border text-left flex items-center gap-2.5 transition-colors ${
                    paymentMethod === 'cod'
                      ? 'bg-light-secondary text-light-on-secondary border-light-secondary'
                      : 'bg-light-surface border-light-outline-variant text-light-on-surface hover:bg-light-surface-container'
                  }`}
                >
                  <Truck className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="text-xs font-semibold">Cash on Delivery</span>
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="mt-2 w-full rounded-lg bg-light-primary text-light-on-primary py-3.5 text-sm font-semibold hover:bg-orange-tint hover:text-on-orange-tint transition-colors"
            >
              Place Order · {formatINR(subtotal)}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

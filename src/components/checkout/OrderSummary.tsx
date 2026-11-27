import { ReactNode } from 'react';
import { formatPrice } from '../../utils/format';
import type { CartItem } from '../../types';

interface OrderSummaryProps {
  /** Item lines — checkout only (omitted on the cart page) */
  items?: CartItem[];
  subtotal: number;
  shipping: number;
  total: number;
  /** CTA slot rendered under the total (cart page) */
  children?: ReactNode;
}

/**
 * Shared order-summary box — used by Cart and Payment/checkout.
 */
export const OrderSummary = ({ items, subtotal, shipping, total, children }: OrderSummaryProps) => (
  <div className="border border-white/[0.06] p-6 self-start sticky top-24" role="region" aria-label="Order summary">
    <p className="text-white/50 text-[10px] tracking-[0.25em] uppercase mb-6">Order Summary</p>

    {items && items.length > 0 && (
      <div className="space-y-4 mb-6 pb-6 border-b border-white/[0.06]">
        {items.map((item) => (
          <div key={`${item.id}-${item.size}-${item.color}`} className="flex justify-between text-sm gap-4">
            <div>
              <p className="text-white/70 font-medium leading-tight">{item.name}</p>
              <p className="text-white/50 text-xs mt-0.5">{item.brand} · Qty {item.quantity}</p>
            </div>
            <p className="text-white/60 flex-shrink-0">{formatPrice(item.price * item.quantity)}</p>
          </div>
        ))}
      </div>
    )}

    <div className="space-y-2 mb-6 pb-6 border-b border-white/[0.06]">
      <div className="flex justify-between text-sm">
        <span className="text-white/50">Subtotal</span>
        <span className="text-white/60">{formatPrice(subtotal)}</span>
      </div>
      <div className="flex justify-between text-sm">
        <span className="text-white/50">Shipping</span>
        <span className="text-white/60">{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
      </div>
      {shipping === 0 && (
        <p className="text-white/50 text-xs" aria-live="polite">Free shipping applied</p>
      )}
    </div>

    <div className={`flex justify-between ${children ? 'mb-8' : ''}`}>
      <span className="text-white font-semibold">Total</span>
      <span className="text-white font-bold text-xl">{formatPrice(total)}</span>
    </div>

    {children}
  </div>
);

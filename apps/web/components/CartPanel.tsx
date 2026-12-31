'use client';

import { useCart } from '@/lib/cart-store';
import Link from 'next/link';

export default function CartPanel() {
  const items = useCart((state) => state.items);
  const changeQuantity = useCart((state) => state.changeQuantity);
  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  return (
    <aside className="rounded-xl border p-4">
      {items.length === 0 && <p>Your cart is empty</p>}
      {items.map((i) => (
        <div
          key={i.id}
          className="flex items-center justify-between gap-2 py-1"
        >
          <span>{i.name}</span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label={`Remove one ${i.name}`}
              onClick={() => changeQuantity(i.id, -1)}
              className="rounded border px-2"
            >
              −
            </button>
            <span>{i.quantity}</span>
            <button
              type="button"
              aria-label={`Add one ${i.name}`}
              onClick={() => changeQuantity(i.id, 1)}
              className="rounded border px-2"
            >
              +
            </button>
          </div>
        </div>
      ))}
      <p className="mt-3 font-bold py-3">Total: Rs {total}</p>
      {items.length > 0 && (
        <Link
          className="mt-3 bg-orange-700 text-white p-2 py-1"
          href="/checkout"
        >
          Go to checkout
        </Link>
      )}
    </aside>
  );
}

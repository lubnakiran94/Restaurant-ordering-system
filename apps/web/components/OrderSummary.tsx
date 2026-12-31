'use client';

import { useCart } from '@/lib/cart-store';

export default function OrderSummary() {
  const items = useCart((state) => state.items);
  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  return (
    <aside className="rounded-xl border p-4">
      <h2 className="mb-3 text-xl font-bold">Order summary</h2>
      {items.map((i) => (
        <p key={i.id} className="flex justify-between">
          <span>
            {i.quantity} x {i.name}
          </span>
          <span>Rs {i.price * i.quantity}</span>
        </p>
      ))}
      <p className="mt-3 font-bold">Total: Rs {total}</p>
    </aside>
  );
}

'use client';

import { useCart } from '@/lib/cart-store';

type Props = { id: number; restaurant: string; name: string; price: number };

export default function MenuItemCard({ id, restaurant, name, price }: Props) {
  const addItem = useCart((state) => state.addItem);
  const clearCart = useCart((state) => state.clearCart);
  const cartRestaurant = useCart((state) => state.items[0]?.restaurant);

  const handleAdd = () => {
    if (cartRestaurant && cartRestaurant !== restaurant) {
      if (
        !window.confirm(
          'Your cart has food from another restaurant. Start a new cart?',
        )
      )
        return;
      clearCart();
    }
    addItem({ id, restaurant, name, price });
  };

  return (
    <li className="flex items-center justify-between gap-3 rounded-xl border p-4">
      <span className="font-bold">{name}</span>
      <span>Rs {price}</span>
      <button type="button" onClick={handleAdd} className="underline">
        Add
      </button>
    </li>
  );
}

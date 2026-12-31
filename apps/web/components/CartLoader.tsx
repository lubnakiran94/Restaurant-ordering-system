'use client';

import { useEffect } from 'react';
import { useCart } from '@/lib/cart-store';

export default function CartLoader() {
  useEffect(() => {
    useCart.persist.rehydrate();
  }, []);

  return null;
}

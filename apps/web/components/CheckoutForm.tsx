'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCart } from '@/lib/cart-store';

export default function CheckoutForm() {
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [payment, setPayment] = useState('cash');
  const [message, setMessage] = useState('');
  const router = useRouter();
  const items = useCart((state) => state.items);
  const clearCart = useCart((state) => state.clearCart);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!address.trim() || !phone.trim()) {
      setMessage('Please enter your address and phone number.');
      return;
    }

    if (!/^\d{11}$/.test(phone)) {
      setMessage('Phone number must be 11 digits, like 03001234567.');
      return;
    }

    if (items.length === 0) {
      setMessage('Your cart is empty.');
      return;
    }

    clearCart();
    router.push('/orders/1001');
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-4 rounded-xl border p-4"
    >
      <textarea
        aria-label="Delivery address"
        placeholder="Delivery address"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
        className="rounded-xl border px-4 py-3"
      />
      <input
        type="tel"
        aria-label="Phone number"
        placeholder="Phone number"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        className="rounded-xl border px-4 py-3"
      />
      <label>
        <input
          type="radio"
          name="payment"
          checked={payment === 'cash'}
          onChange={() => setPayment('cash')}
        />{' '}
        Cash on delivery
      </label>
      <label>
        <input
          type="radio"
          name="payment"
          checked={payment === 'online'}
          onChange={() => setPayment('online')}
        />{' '}
        Online payment
      </label>
      <button
        type="submit"
        className="rounded-full bg-orange-700 py-3 font-bold text-white"
      >
        Place order
      </button>
      {message && <p role="status">{message}</p>}
    </form>
  );
}

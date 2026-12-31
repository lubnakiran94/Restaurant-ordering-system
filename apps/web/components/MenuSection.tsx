'use client';

import { useState } from 'react';
import MenuSidebar from './MenuSidebar';
import MenuItemCard from './MenuItemCard';
import { menuItems } from '@/lib/menu';

export default function MenuSection({ slug }: { slug: string }) {
  const [selected, setSelected] = useState('All');

  const items = menuItems.filter(
    (item) =>
      item.restaurant === slug &&
      (selected === 'All' || item.category === selected),
  );
  return (
    <>
      <MenuSidebar selected={selected} onSelect={setSelected} />
      <ul className="flex flex-col gap-3">
        {items.map((item) => (
          <MenuItemCard
            key={item.id}
            id={item.id}
            name={item.name}
            price={item.price}
            restaurant={slug}
          />
        ))}
      </ul>
    </>
  );
}

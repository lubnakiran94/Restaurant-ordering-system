'use client';

import { useState } from 'react';
import SearchHero from './SearchHero';
import RestaurantCard from './RestaurantCard';
import { restaurants } from '@/lib/restaurants';

export default function RestaurantExplorer() {
  const [query, setQuery] = useState('');

  const results = restaurants.filter((r) =>
    r.name.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <>
      <SearchHero query={query} setQuery={setQuery} />
      {results.length === 0 ? (
        <h2 className="p-5">No restaurants found!</h2>
      ) : (
        <section className="grid gap-4 p-5 sm:grid-cols-3">
          {results.map((r) => (
            <RestaurantCard key={r.id} {...r} />
          ))}
        </section>
      )}
    </>
  );
}

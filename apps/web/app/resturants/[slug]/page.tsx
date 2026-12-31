import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import { restaurants } from '@/lib/restaurants';
import MenuItemCard from '@/components/MenuItemCard';
import MenuSection from '@/components/MenuSection';
import { menuItems } from '@/lib/menu';
import Link from 'next/link';
import CartPanel from '@/components/CartPanel';
type Props = {
  params: Promise<{ slug: string }>;
};

export default async function RestaurantPage({ params }: Props) {
  const { slug } = await params;
  const restaurant = restaurants.find((r) => r.slug === slug);

  if (!restaurant) notFound();

  const items = menuItems.filter((item) => item.restaurant === slug);

  return (
    <>
      <Header />
      <Link href="/" className="underline">
        ← Back to restaurants
      </Link>

      {/* Cover */}
      <section className="mt-4  p-6">
        <div className="text-7xl">{restaurant.emoji}</div>
        <h1 className="text-3xl font-bold">{restaurant.name}</h1>
        <p>
          {restaurant.cuisine}, {restaurant.minutes} min
        </p>
      </section>

      {/* Three columns */}
      <div className="mt-4 grid items-start gap-4 lg:grid-cols-[1fr_1fr_1fr]">
        <MenuSection slug={slug} />

        <CartPanel />
      </div>
    </>
  );
}

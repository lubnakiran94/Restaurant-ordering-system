import Image from 'next/image';
import Header from '@/components/Header';
import RestaurantExplorer from '@/components/RestaurantExplorer';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <RestaurantExplorer />
      </main>
    </>
  );
}

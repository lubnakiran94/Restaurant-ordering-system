import Link from 'next/link';
type Props = {
  name: string;
  cuisine: string;
  minutes: number;
  emoji: string;
  slug: string;
};
export default function ResturantCard({
  name,
  cuisine,
  minutes,
  emoji,
  slug,
}: Props) {
  return (
    <Link href={`/resturants/${slug}`} className="block rounded-xl border p-4">
      <div className="text-6xl py-3">{emoji}</div>
      <h3 className="font-bold">{name}</h3>
      <p>{cuisine}</p>
      <p>{minutes} min</p>
    </Link>
  );
}

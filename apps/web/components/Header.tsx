import Link from 'next/link';
export default function Header() {
  return (
    <header className="flex items-center justify-between bg-orange-700 px-5 py-4 text-white">
      <Link href="/" className="text-xl font-bold">
        Food Platform
      </Link>
      <div className="flex gap-4">
        <Link href="/login">Log in</Link>
        <Link href="/cart">Cart</Link>
      </div>
    </header>
  );
}

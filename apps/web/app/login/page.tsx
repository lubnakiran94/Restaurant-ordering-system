import Link from 'next/link';
import Header from '@/components/Header';
import LoginForm from '@/components/LoginForm';

export default function LoginPage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-sm p-5">
        <h1 className="mb-4 text-3xl font-bold">Log in</h1>
        <LoginForm />
        <Link href="/register" className="mt-4 block underline">
          Create an account
        </Link>
      </main>
    </>
  );
}

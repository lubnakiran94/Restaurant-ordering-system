import Link from 'next/link';
import Header from '@/components/Header';
import RegisterForm from '@/components/RegisterForm';

export default function LoginPage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-sm p-5">
        <h1 className="mb-4 text-3xl font-bold">Register</h1>
        <RegisterForm />
        <p className="mt-4 block">
          Already have an account?
          <Link href="/register" className="p-2 underline">
            Login
          </Link>
        </p>
      </main>
    </>
  );
}

import Header from '@/components/Header';

const steps = [
  'Placed',
  'Accepted',
  'Preparing',
  'Out for delivery',
  'Delivered',
];

type Props = { params: Promise<{ id: string }> };

export default async function OrderPage({ params }: Props) {
  const { id } = await params;
  const current = 2;

  return (
    <>
      <Header />
      <main className="p-5">
        <h1 className="mb-4 text-3xl font-bold">Order #{id}</h1>
        <ol className="flex max-w-md flex-col gap-3">
          {steps.map((step, index) => (
            <li
              key={step}
              className={`rounded-xl border p-4 ${
                index <= current
                  ? 'border-green-700 bg-green-50 text-green-700'
                  : 'text-gray-500'
              }`}
            >
              {index <= current ? '●' : '○'} {step}
            </li>
          ))}
        </ol>
      </main>
    </>
  );
}

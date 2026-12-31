import Header from '@/components/Header';
import OrderSummary from '@/components/OrderSummary';
import CheckoutForm from '@/components/CheckoutForm';
export default function Checkout() {
  return (
    <>
      <Header />
      <main className="p-5">
        <h1 className="mb-4 text-3xl font-bold">Checkout</h1>
        <div className="grid items-start gap-4 lg:grid-cols-2">
          <CheckoutForm />
          <OrderSummary />
        </div>
      </main>
    </>
  );
}

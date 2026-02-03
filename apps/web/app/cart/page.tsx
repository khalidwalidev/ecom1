export default function CartPage() {
  return (
    <section className="container-page py-10">
      <h1 className="text-2xl font-semibold">Cart</h1>
      <div className="mt-6 grid gap-6 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-4">
          {Array.from({ length: 2 }).map((_, index) => (
            <div key={`cart-${index}`} className="flex items-center justify-between rounded-2xl border p-4">
              <div>
                <p className="text-sm font-semibold">Aurora Sneaker</p>
                <p className="text-sm text-slate-500">Size 41 · Qty 1</p>
              </div>
              <p className="text-sm font-semibold">৳ 8,999</p>
            </div>
          ))}
        </div>
        <div className="rounded-2xl border p-6">
          <p className="text-sm font-semibold">Order Summary</p>
          <div className="mt-4 space-y-2 text-sm text-slate-600">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>৳ 17,998</span>
            </div>
            <div className="flex justify-between">
              <span>Delivery</span>
              <span>৳ 120</span>
            </div>
            <div className="flex justify-between font-semibold text-slate-900">
              <span>Total</span>
              <span>৳ 18,118</span>
            </div>
          </div>
          <button className="mt-6 w-full rounded-full bg-brand-600 px-6 py-3 text-sm text-white">
            Proceed to Checkout
          </button>
        </div>
      </div>
    </section>
  );
}

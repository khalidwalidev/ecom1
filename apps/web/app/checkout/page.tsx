export default function CheckoutPage() {
  return (
    <section className="container-page py-10">
      <h1 className="text-2xl font-semibold">Checkout</h1>
      <div className="mt-6 grid gap-6 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-6">
          <div className="rounded-2xl border p-6">
            <p className="text-sm font-semibold">Shipping Address</p>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {['First Name', 'Last Name', 'Phone', 'City'].map((label) => (
                <input key={label} className="rounded-full border border-slate-200 px-4 py-2 text-sm" placeholder={label} />
              ))}
              <input className="md:col-span-2 rounded-full border border-slate-200 px-4 py-2 text-sm" placeholder="Address" />
            </div>
          </div>
          <div className="rounded-2xl border p-6">
            <p className="text-sm font-semibold">Payment</p>
            <div className="mt-4 space-y-3 text-sm">
              <label className="flex items-center gap-2">
                <input type="radio" name="payment" defaultChecked /> bKash
              </label>
              <label className="flex items-center gap-2">
                <input type="radio" name="payment" /> Cash on Delivery
              </label>
            </div>
          </div>
        </div>
        <div className="rounded-2xl border p-6">
          <p className="text-sm font-semibold">Summary</p>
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
          <button className="mt-6 w-full rounded-full bg-brand-600 px-6 py-3 text-sm text-white">Pay Now</button>
        </div>
      </div>
    </section>
  );
}

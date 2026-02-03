export default function ProductDetailPage() {
  return (
    <section className="container-page py-10">
      <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
        <div className="space-y-4">
          <div className="rounded-3xl bg-slate-100 p-8">
            <img src="https://placehold.co/700x700/png" alt="Product" className="w-full rounded-2xl" />
          </div>
          <div className="grid grid-cols-3 gap-3">
            {Array.from({ length: 3 }).map((_, index) => (
              <img
                key={`thumb-${index}`}
                src="https://placehold.co/200x200/png"
                alt="Thumbnail"
                className="h-24 w-full rounded-xl object-cover"
              />
            ))}
          </div>
        </div>
        <div>
          <p className="text-xs uppercase text-slate-500">New Arrival</p>
          <h1 className="mt-3 text-3xl font-semibold">Aurora Sneaker</h1>
          <p className="mt-2 text-lg text-brand-600">৳ 8,999</p>
          <p className="mt-4 text-sm text-slate-600">
            Lightweight comfort with premium cushioning, breathable mesh, and responsive grip for everyday wear.
          </p>
          <div className="mt-6 space-y-4">
            <div>
              <p className="text-sm font-semibold">Size</p>
              <div className="mt-2 flex gap-2">
                {['40', '41', '42'].map((size) => (
                  <button key={size} className="rounded-full border border-slate-200 px-4 py-2 text-sm">
                    {size}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold">Color</p>
              <div className="mt-2 flex gap-2">
                {['Stone', 'Black', 'Sand'].map((color) => (
                  <button key={color} className="rounded-full border border-slate-200 px-4 py-2 text-sm">
                    {color}
                  </button>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200 p-4 text-sm">
              <p>In stock — ships in 24 hours</p>
              <p className="mt-2 text-slate-500">Delivery estimate: 2-4 business days</p>
            </div>
            <div className="flex gap-3">
              <button className="flex-1 rounded-full bg-brand-600 px-6 py-3 text-sm text-white">Add to Cart</button>
              <button className="rounded-full border border-slate-200 px-4 py-3 text-sm">Wishlist</button>
            </div>
          </div>
          <div className="mt-8 rounded-2xl border border-slate-200 p-6">
            <p className="text-sm font-semibold">Reviews & Ratings</p>
            <p className="mt-2 text-sm text-slate-500">4.8 average rating from 120 reviews.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

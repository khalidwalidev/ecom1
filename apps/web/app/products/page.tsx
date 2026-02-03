const filters = ['Category', 'Brand', 'Price', 'Rating', 'Availability'];
const items = Array.from({ length: 8 }).map((_, index) => ({
  name: `Product ${index + 1}`,
  price: '৳ 4,500',
  image: 'https://placehold.co/500x500/png'
}));

export default function ProductsPage() {
  return (
    <section className="container-page py-10">
      <div className="flex flex-col gap-6 lg:flex-row">
        <aside className="w-full max-w-xs rounded-2xl border border-slate-200 p-6">
          <p className="text-sm font-semibold">Filters</p>
          <div className="mt-4 space-y-3 text-sm text-slate-600">
            {filters.map((filter) => (
              <div key={filter} className="flex items-center justify-between">
                <span>{filter}</span>
                <span className="text-xs text-slate-400">Any</span>
              </div>
            ))}
          </div>
        </aside>
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase text-slate-500">Product List</p>
              <h1 className="mt-2 text-2xl font-semibold">All Products</h1>
            </div>
            <div className="flex gap-3 text-sm text-slate-500">
              <button>Grid</button>
              <button>List</button>
              <select className="rounded-full border border-slate-200 px-3 py-1">
                <option>Sort by</option>
                <option>Newest</option>
                <option>Price: Low to High</option>
              </select>
            </div>
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <div key={item.name} className="rounded-2xl border border-slate-200 p-4">
                <img src={item.image} alt={item.name} className="h-40 w-full rounded-xl object-cover" />
                <div className="mt-4">
                  <p className="text-sm font-semibold">{item.name}</p>
                  <p className="text-sm text-slate-500">{item.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

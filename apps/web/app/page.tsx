const featuredCategories = [
  { title: 'Everyday Essentials', items: '120 items', image: 'https://placehold.co/600x400/png' },
  { title: 'Luxury Beauty', items: '80 items', image: 'https://placehold.co/600x400/png' },
  { title: 'Smart Living', items: '54 items', image: 'https://placehold.co/600x400/png' }
];

const products = [
  { name: 'Aurora Sneaker', price: '৳ 8,999', image: 'https://placehold.co/600x600/png' },
  { name: 'Luma Jacket', price: '৳ 6,499', image: 'https://placehold.co/600x600/png' },
  { name: 'Velvet Tote', price: '৳ 4,200', image: 'https://placehold.co/600x600/png' },
  { name: 'Mist Serum', price: '৳ 2,450', image: 'https://placehold.co/600x600/png' }
];

export default function HomePage() {
  return (
    <div className="space-y-16">
      <section className="container-page py-10">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-3xl bg-slate-100 p-8">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>Summer Edit</span>
              <span>Slide 01 / 03</span>
            </div>
            <h1 className="mt-4 text-4xl font-semibold leading-tight text-slate-900">
              Discover the new season drops with lightning-fast delivery.
            </h1>
            <p className="mt-4 text-sm text-slate-600">
              Shop curated collections, limited offers, and premium essentials designed for everyday comfort.
            </p>
            <div className="mt-6 flex gap-3">
              <button className="rounded-full bg-brand-600 px-6 py-3 text-sm text-white">Shop Now</button>
              <button className="rounded-full border border-slate-200 px-6 py-3 text-sm">View Lookbook</button>
            </div>
            <div className="mt-8 flex gap-6 text-xs text-slate-500">
              <span>Autoplay 5s</span>
              <span>Manual controls</span>
            </div>
          </div>
          <div className="grid gap-4">
            <div className="rounded-3xl bg-[url('https://placehold.co/600x400/png')] bg-cover bg-center p-6 text-white">
              <p className="text-xs uppercase">Flash Sale</p>
              <p className="mt-2 text-2xl font-semibold">Up to 40% off</p>
              <p className="mt-6 text-xs">Ends in 02:12:45</p>
            </div>
            <div className="rounded-3xl border border-slate-200 p-6">
              <p className="text-xs uppercase text-slate-500">New arrival</p>
              <p className="mt-2 text-lg font-semibold">Minimalist travel gear</p>
              <p className="mt-4 text-sm text-slate-500">Upgrade your essentials with smart storage.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="container-page">
        <div className="grid gap-6 md:grid-cols-3">
          {featuredCategories.map((category) => (
            <div key={category.title} className="overflow-hidden rounded-2xl border border-slate-200">
              <img src={category.image} alt={category.title} className="h-44 w-full object-cover" />
              <div className="p-4">
                <p className="text-sm font-semibold">{category.title}</p>
                <p className="text-xs text-slate-500">{category.items}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="container-page">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase text-slate-500">Best Sellers</p>
            <h2 className="mt-2 text-2xl font-semibold">Top picks this week</h2>
          </div>
          <button className="text-sm text-brand-600">View all</button>
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <div key={product.name} className="rounded-2xl border border-slate-200 p-4">
              <img src={product.image} alt={product.name} className="h-44 w-full rounded-xl object-cover" />
              <div className="mt-4">
                <p className="text-sm font-semibold">{product.name}</p>
                <p className="text-sm text-slate-500">{product.price}</p>
                <button className="mt-3 w-full rounded-full border border-slate-200 py-2 text-sm">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="container-page">
        <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
          <div className="rounded-3xl bg-slate-900 px-8 py-10 text-white">
            <p className="text-xs uppercase text-slate-300">Flash sale</p>
            <h3 className="mt-3 text-3xl font-semibold">48-hour tech essentials</h3>
            <p className="mt-3 text-sm text-slate-300">
              Save big on speakers, headphones, and smart gadgets. Limited stock, limited time.
            </p>
            <div className="mt-6 flex gap-4 text-center text-xs text-slate-200">
              <div className="rounded-2xl border border-slate-700 px-4 py-3">
                <p className="text-lg font-semibold">12</p>
                <p>Hours</p>
              </div>
              <div className="rounded-2xl border border-slate-700 px-4 py-3">
                <p className="text-lg font-semibold">45</p>
                <p>Minutes</p>
              </div>
              <div className="rounded-2xl border border-slate-700 px-4 py-3">
                <p className="text-lg font-semibold">22</p>
                <p>Seconds</p>
              </div>
            </div>
          </div>
          <div className="rounded-3xl border border-dashed border-slate-300 p-8">
            <p className="text-xs uppercase text-slate-500">New Arrivals</p>
            <h3 className="mt-3 text-xl font-semibold">Daily essentials refresh</h3>
            <p className="mt-3 text-sm text-slate-500">Fresh drops curated for style and performance.</p>
            <button className="mt-5 rounded-full bg-brand-600 px-5 py-2 text-sm text-white">Browse now</button>
          </div>
        </div>
      </section>

      <section className="container-page pb-16">
        <div className="rounded-3xl bg-slate-100 p-8 text-center">
          <p className="text-xs uppercase text-slate-500">Newsletter</p>
          <h3 className="mt-3 text-2xl font-semibold">Get early access to drops + insider rewards</h3>
          <p className="mt-3 text-sm text-slate-500">
            Subscribe for new arrivals, restocks, and exclusive promotions.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <input
              className="w-full max-w-md rounded-full border border-slate-200 px-4 py-3 text-sm"
              placeholder="Enter your email"
            />
            <button className="rounded-full bg-brand-600 px-6 py-3 text-sm text-white">Subscribe</button>
          </div>
        </div>
      </section>
    </div>
  );
}

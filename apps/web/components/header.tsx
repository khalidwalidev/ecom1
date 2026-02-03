const navigation = [
  {
    label: 'Women',
    children: ['Dresses', 'Tops', 'Shoes', 'Accessories']
  },
  {
    label: 'Men',
    children: ['Sneakers', 'Outerwear', 'Essentials', 'Accessories']
  },
  {
    label: 'Beauty',
    children: ['Skincare', 'Hair', 'Makeup', 'Fragrance']
  },
  {
    label: 'Home',
    children: ['Decor', 'Kitchen', 'Lighting', 'Outdoor']
  }
];

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-white shadow-sm">
      <div className="bg-slate-900 text-white text-xs">
        <div className="container-page flex items-center justify-between py-2">
          <div className="flex items-center gap-4">
            <span>Hotline: +880 1900-000000</span>
            <span className="hidden sm:inline">WhatsApp: +880 1900-000001</span>
          </div>
          <div className="flex items-center gap-3">
            <span>Free shipping over ৳1500</span>
            <span className="hidden sm:inline">BDT | EN</span>
          </div>
        </div>
      </div>

      <div className="border-b">
        <div className="container-page flex items-center justify-between py-3 gap-6">
          <div className="text-lg font-semibold tracking-tight">Ecom1</div>
          <div className="flex-1 max-w-xl">
            <label className="relative block">
              <span className="sr-only">Search</span>
              <input
                className="w-full rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm focus:border-brand-500 focus:outline-none"
                placeholder="Search for products, brands, and categories"
              />
            </label>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <button className="hover:text-brand-600">Account</button>
            <button className="hover:text-brand-600">Wishlist</button>
            <button className="rounded-full bg-brand-600 px-4 py-2 text-white">Cart (2)</button>
          </div>
        </div>
      </div>

      <nav className="border-b bg-white">
        <div className="container-page flex items-center gap-8 py-2 text-sm font-medium">
          {navigation.map((item) => (
            <div key={item.label} className="group relative py-2">
              <span className="cursor-pointer text-slate-700 hover:text-brand-600">{item.label}</span>
              <div className="absolute left-0 top-full hidden w-64 rounded-xl bg-white p-4 shadow-xl group-hover:block">
                <p className="text-xs uppercase text-slate-400">Popular in {item.label}</p>
                <ul className="mt-3 space-y-2">
                  {item.children.map((child) => (
                    <li key={child} className="text-sm text-slate-600 hover:text-brand-600">
                      {child}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
          <span className="ml-auto text-brand-600">Flash Sale</span>
        </div>
      </nav>
    </header>
  );
}

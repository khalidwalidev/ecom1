export default function AccountPage() {
  return (
    <section className="container-page py-10">
      <h1 className="text-2xl font-semibold">My Account</h1>
      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_2fr]">
        <aside className="rounded-2xl border p-6 text-sm text-slate-600">
          <ul className="space-y-3">
            <li className="font-semibold text-slate-900">Profile</li>
            <li>Addresses</li>
            <li>Orders</li>
            <li>Returns</li>
            <li>Wishlist</li>
          </ul>
        </aside>
        <div className="rounded-2xl border p-6">
          <p className="text-sm font-semibold">Profile Details</p>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {['Full Name', 'Email', 'Phone'].map((label) => (
              <input key={label} className="rounded-full border border-slate-200 px-4 py-2 text-sm" placeholder={label} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

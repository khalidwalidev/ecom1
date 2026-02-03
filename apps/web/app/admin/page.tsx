export default function AdminPage() {
  return (
    <section className="container-page py-10">
      <h1 className="text-2xl font-semibold">Admin Dashboard</h1>
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        {['Orders', 'Products', 'Marketing', 'Analytics', 'Theme Settings', 'Courier'].map((item) => (
          <div key={item} className="rounded-2xl border p-6">
            <p className="text-sm font-semibold">{item}</p>
            <p className="mt-2 text-sm text-slate-500">Manage {item.toLowerCase()}.</p>
          </div>
        ))}
      </div>
    </section>
  );
}

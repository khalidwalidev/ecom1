export default function Footer() {
  return (
    <footer className="border-t bg-slate-900 text-white">
      <div className="container-page grid gap-10 py-12 md:grid-cols-4">
        <div>
          <p className="text-lg font-semibold">Ecom1</p>
          <p className="mt-3 text-sm text-slate-300">
            Premium products curated for modern lifestyles. Fast shipping, secure checkout, and easy returns.
          </p>
          <div className="mt-4 flex gap-3 text-xs text-slate-300">
            <span className="rounded-full border border-slate-700 px-3 py-1">SSL Secure</span>
            <span className="rounded-full border border-slate-700 px-3 py-1">Trusted Seller</span>
          </div>
        </div>
        <div>
          <p className="text-sm font-semibold">Shop</p>
          <ul className="mt-3 space-y-2 text-sm text-slate-300">
            <li>New Arrivals</li>
            <li>Best Sellers</li>
            <li>Sale</li>
            <li>Gift Cards</li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold">Support</p>
          <ul className="mt-3 space-y-2 text-sm text-slate-300">
            <li>Contact Us</li>
            <li>Shipping & Returns</li>
            <li>FAQ</li>
            <li>Privacy Policy</li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold">Newsletter</p>
          <p className="mt-3 text-sm text-slate-300">Get early access to launches and exclusive offers.</p>
          <div className="mt-4 flex gap-2">
            <input
              className="w-full rounded-full border border-slate-700 bg-slate-800 px-4 py-2 text-sm text-white"
              placeholder="you@example.com"
            />
            <button className="rounded-full bg-brand-600 px-4 py-2 text-sm">Subscribe</button>
          </div>
        </div>
      </div>
      <div className="border-t border-slate-800 py-4 text-center text-xs text-slate-400">
        © 2024 Ecom1. All rights reserved.
      </div>
    </footer>
  );
}

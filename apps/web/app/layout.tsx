import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Header from '../components/header';
import Footer from '../components/footer';
import ConsentBanner from '../components/consent-banner';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Ecom1 — Modern Commerce',
  description: 'Modern e-commerce storefront with fast checkout and curated collections.',
  metadataBase: new URL('https://ecom1.local'),
  openGraph: {
    title: 'Ecom1 — Modern Commerce',
    description: 'Shop new arrivals, best sellers, and curated collections.',
    type: 'website'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Header />
        <ConsentBanner />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

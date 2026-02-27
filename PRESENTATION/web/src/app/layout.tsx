import type { Metadata } from 'next';
import { Sora } from 'next/font/google';
import './globals.css';
import Navbar from './components/Navbar';
import CartSidebar from './components/CartSidebar';
import Footer from './components/Footer';

const sora = Sora({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'TechStore - Premium',
  description: 'Premium Tech Gear',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${sora.className} ui-bg min-h-screen text-slate-50 antialiased`}>
        <Navbar />
        <main className="ui-container py-10 md:py-12">
          {children}
        </main>
        <Footer />
        <CartSidebar />
      </body>
    </html>
  );
}

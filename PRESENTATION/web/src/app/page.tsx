import ProductList from './components/ProductList';
import { Product } from '../store/store';
import { Suspense } from 'react';
import Skeleton from './components/Skeleton';
import HeroBanner from './components/HeroBanner';

// This simulates a secure database fetch that happens ON THE SERVER SIDE using Next.js App Router rules.
async function fetchProducts(): Promise<Product[]> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 800));

  return [
    {
      id: "p_001",
      name: "MacBook Pro M2 14-inch",
      description: "Apple M2 Pro chip with 10-core CPU and 16-core GPU, 16GB RAM, 512GB SSD.",
      price: 1999.00,
      category: "Laptops",
      imageUrl: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=600",
      stock: 15
    },
    {
      id: "p_002",
      name: "Sony WH-1000XM5",
      description: "Industry Leading Noise Canceling Wireless Bluetooth Headphones.",
      price: 348.00,
      category: "Audio",
      imageUrl: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&q=80&w=600",
      stock: 42
    },
    {
      id: "p_003",
      name: "Keychron Q1 Pro",
      description: "QMK/VIA Wireless Custom Mechanical Keyboard with Gateron switches.",
      price: 199.00,
      category: "Accessories",
      imageUrl: "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&q=80&w=600",
      stock: 25
    },
    {
      id: "p_004",
      name: "Logitech MX Master 3S",
      description: "Performance Wireless Mouse with ultrafast scrolling and 8K DPI sensor.",
      price: 99.99,
      category: "Accessories",
      imageUrl: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&q=80&w=600",
      stock: 50
    },
    {
      id: "p_005",
      name: "LG UltraFine 27-inch 4K",
      description: "UHD Monitor with USB-C and IPS panel for creative professionals.",
      price: 379.99,
      category: "Monitors",
      imageUrl: "https://images.unsplash.com/photo-1585792180666-f7347c490ee2?auto=format&fit=crop&q=80&w=600",
      stock: 8
    },
    {
      id: "p_006",
      name: "iPad Air 5th Gen",
      description: "10.9-inch display, M1 chip, 64GB storage, Wi-Fi 6.",
      price: 599.00,
      category: "Tablets",
      imageUrl: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&q=80&w=600",
      stock: 30
    }
  ];
}

export default async function Home() {
  const productsPromise = fetchProducts();

  return (
    <>
      <HeroBanner
        title="Premium Tech Gear"
        subtitle="Discover the latest gadgets and accessories designed for professionals and creators."
        imageUrl="https://images.unsplash.com/photo-1517430816045-df4b7de11ddeb?auto=format&fit=crop&q=80&w=1400"
      />

      <Suspense fallback={<Skeleton />}>
        {/* Next.js 15 Async Server component resolution pattern */}
        <ProductServerContainer promise={productsPromise} />
      </Suspense>
    </>
  );
}

// Internal Server Component boundary to cleanly await the promise and trigger suspense
async function ProductServerContainer({ promise }: Readonly<{ promise: Promise<Product[]> }>) {
  const products = await promise;
  return <ProductList initialProducts={products} />;
}

"use client";

import { ShoppingBag, Laptop } from 'lucide-react';
import { useStore } from '../../store/store';
import SearchBar from './SearchBar';
import CategoryNav from './CategoryNav';

export default function Navbar() {
    const { cartItems, toggleCart, setSearchQuery, setCategoryFilter } = useStore();

    const badgeCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

    return (
        <header className="sticky top-0 z-40 w-full">
            <div className="glass-strong border-b border-white/10 shadow-[0_12px_40px_rgba(0,0,0,0.45)]">
                <div className="ui-container">
                    <div className="flex items-center justify-between py-4">
                        {/* logo + name */}
                        <div className="flex items-center gap-3">
                            <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-cyan-300 to-fuchsia-500 text-slate-950 grid place-items-center shadow-glow">
                                <Laptop className="h-5 w-5" />
                            </div>
                            <h1 className="text-lg sm:text-xl font-extrabold tracking-tight text-white">
                                TechStore
                            </h1>
                        </div>

                        {/* search bar */}
                        <div className="hidden lg:block w-[440px]">
                            <SearchBar onSearch={(q) => setSearchQuery(q)} />
                        </div>

                        {/* cart button */}
                        <button
                            onClick={toggleCart}
                            className="ui-btn-ghost relative px-3 sm:px-4"
                        >
                            <ShoppingBag className="h-5 w-5" />
                            {badgeCount > 0 && (
                                <span className="absolute -top-2 -right-2 bg-gradient-to-r from-cyan-300 to-fuchsia-500 text-slate-950 text-xs font-black px-2 py-0.5 min-w-[22px] rounded-full flex items-center justify-center shadow-glow">
                                    {badgeCount}
                                </span>
                            )}
                        </button>
                    </div>

                    <div className="pb-4 flex flex-col gap-3">
                        <div className="lg:hidden">
                            <SearchBar onSearch={(q) => setSearchQuery(q)} />
                        </div>

                        {/* categories nav */}
                        <CategoryNav
                            categories={[
                                'Laptops',
                                'Audio',
                                'Accessories',
                                'Monitors',
                                'Tablets',
                            ]}
                            onSelect={(cat) => setCategoryFilter(cat)}
                        />
                    </div>
                </div>
            </div>
        </header>
    );
}

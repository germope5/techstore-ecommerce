import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    category: string;
    imageUrl: string;
    stock: number;
}

export interface CartItem extends Product {
    quantity: number;
}

interface StoreState {
    products: Product[];
    cartItems: CartItem[];
    isCartOpen: boolean;
    searchQuery: string;
    categoryFilter: string | null;

    // Actions
    setProducts: (products: Product[]) => void;
    toggleCart: () => void;
    addToCart: (product: Product) => void;
    removeFromCart: (productId: string) => void;
    updateQuantity: (productId: string, quantity: number) => void;
    clearCart: () => void;
    setSearchQuery: (q: string) => void;
    setCategoryFilter: (cat: string | null) => void;
}

export const useStore = create<StoreState>()(
    persist(
        (set) => ({
            products: [], // We don't persist products, but they need to exist in the global state for the session
            cartItems: [],
            isCartOpen: false,
            searchQuery: '',
            categoryFilter: null,

            setProducts: (products) => set({ products }),

            toggleCart: () => set((state) => ({ isCartOpen: !state.isCartOpen })),

            addToCart: (product) => set((state) => {
                const existing = state.cartItems.find(item => item.id === product.id);
                if (existing) {
                    return {
                        cartItems: state.cartItems.map(item =>
                            item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
                        )
                    };
                }
                return { cartItems: [...state.cartItems, { ...product, quantity: 1 }] };
            }),

            removeFromCart: (productId) => set((state) => ({
                cartItems: state.cartItems.filter(item => item.id !== productId)
            })),

            updateQuantity: (productId, quantity) => set((state) => {
                if (quantity <= 0) {
                    return {
                        cartItems: state.cartItems.filter(item => item.id !== productId)
                    };
                }
                return {
                    cartItems: state.cartItems.map(item =>
                        item.id === productId ? { ...item, quantity } : item
                    )
                };
            }),

            clearCart: () => set({ cartItems: [] }),
            setSearchQuery: (q) => set({ searchQuery: q }),
            setCategoryFilter: (cat) => set({ categoryFilter: cat })
        }),
        {
            name: 'techstore-cart-storage', // Key underneath which in localStorage it's saved
            storage: createJSONStorage(() => localStorage), // (optional) by default, 'localStorage' is used
            partialize: (state) => ({ cartItems: state.cartItems }), // Only persist the cartItems array, avoid caching stale products or cart UX state
        }
    )
);

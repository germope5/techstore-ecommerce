"use client";

import { X, Plus, Minus, ShoppingCart } from 'lucide-react';
import { useStore, CartItem } from '../../store/store';

export default function CartSidebar() {
    const { cartItems, isCartOpen, toggleCart, removeFromCart, updateQuantity, clearCart } = useStore();

    const total = cartItems.reduce((acc: number, item: CartItem) => acc + (item.price * item.quantity), 0);

    const handleCheckout = () => {
        if (cartItems.length === 0) return;
        alert(`Checkout complete! Total: $${total.toFixed(2)}`);
        clearCart();
        toggleCart();
    };

    return (
        <>
            {/* Overlay */}
            <div
                className={`fixed inset-0 bg-black/40 backdrop-blur-sm z-50 transition-opacity duration-300 ${isCartOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}
                onClick={toggleCart}
            />

            {/* Sidebar panel */}
            <aside
                className={`fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out flex flex-col ${isCartOpen ? 'translate-x-0' : 'translate-x-full'}`}
            >
                <div className="flex items-center justify-between p-6 border-b border-gray-100">
                    <h2 className="text-xl font-bold flex items-center gap-2">
                        <ShoppingCart className="h-5 w-5" />
                        Your Cart
                    </h2>
                    <button
                        onClick={toggleCart}
                        className="p-2 text-gray-400 hover:text-gray-900 transition-colors bg-gray-50 hover:bg-gray-100 rounded-lg"
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
                    {cartItems.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-full text-gray-400 gap-4">
                            <ShoppingCart className="h-16 w-16 opacity-20" />
                            <p className="text-lg">Your cart is empty.</p>
                        </div>
                    ) : (
                        cartItems.map((item) => (
                            <div key={item.id} className="flex gap-4 p-4 bg-gray-50 rounded-xl border border-gray-100">
                                <img src={item.imageUrl} alt={item.name} className="w-20 h-20 object-contain mix-blend-multiply" />
                                <div className="flex-1 flex flex-col">
                                    <h4 className="font-semibold text-gray-900 text-sm leading-tight mb-1">{item.name}</h4>
                                    <p className="text-indigo-600 font-bold text-sm mb-3">${item.price.toFixed(2)}</p>
                                    <div className="flex items-center justify-between mt-auto">
                                        <div className="flex items-center bg-white border border-gray-200 rounded-lg overflow-hidden">
                                            <button
                                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                className="px-2 py-1 hover:bg-gray-50 text-gray-600 transition-colors"
                                            >
                                                <Minus className="h-3 w-3" />
                                            </button>
                                            <span className="px-3 text-sm font-semibold">{item.quantity}</span>
                                            <button
                                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                className="px-2 py-1 hover:bg-gray-50 text-gray-600 transition-colors"
                                            >
                                                <Plus className="h-3 w-3" />
                                            </button>
                                        </div>
                                        <button
                                            onClick={() => removeFromCart(item.id)}
                                            className="text-xs font-semibold text-red-500 hover:text-red-700 transition-colors"
                                        >
                                            Remove
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                <div className="p-6 bg-gray-50 border-t border-gray-200">
                    <div className="flex justify-between items-center mb-6 text-lg font-bold text-gray-900">
                        <span>Subtotal</span>
                        <span>${total.toFixed(2)}</span>
                    </div>
                    <button
                        onClick={handleCheckout}
                        disabled={cartItems.length === 0}
                        className="w-full py-4 px-6 bg-indigo-600 text-white rounded-xl font-bold text-base shadow-lg shadow-indigo-200 hover:bg-indigo-700 hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:shadow-none"
                    >
                        Checkout Securely
                    </button>
                </div>
            </aside>
        </>
    );
}

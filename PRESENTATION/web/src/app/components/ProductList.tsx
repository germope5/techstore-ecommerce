"use client";

import { useEffect } from 'react';
import { useStore, Product } from '../../store/store';
import { ShoppingCart } from 'lucide-react';

interface ProductListProps {
    initialProducts: Product[];
}

export default function ProductList({ initialProducts }: Readonly<ProductListProps>) {
    const { products, setProducts, addToCart, searchQuery, categoryFilter } = useStore();

    // Hydrate the store with server-fetched products once
    useEffect(() => {
        if (products.length === 0 && initialProducts.length > 0) {
            setProducts(initialProducts);
        }
    }, [initialProducts, products.length, setProducts]);

    // filter products based on search/category
    const filtered = products.filter((product) => {
        let matches = true;
        if (searchQuery) {
            matches = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                      product.description.toLowerCase().includes(searchQuery.toLowerCase());
        }
        if (matches && categoryFilter) {
            matches = product.category === categoryFilter;
        }
        return matches;
    });

    const display = filtered.length > 0 ? filtered : products;
    const itemsToRender = display.length > 0 ? display : initialProducts;

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {itemsToRender.map((product) => (
                <div
                    key={product.id}
                    className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 border border-transparent hover:border-indigo-100 flex flex-col"
                >
                    <div className="relative overflow-hidden rounded-xl mb-6 bg-gray-50 flex items-center justify-center p-6 h-48 transition-colors group-hover:bg-indigo-50/50">
                        <img
                            src={product.imageUrl}
                            alt={product.name}
                            className="object-contain h-full mix-blend-multiply transition-transform duration-500 group-hover:scale-110"
                        />
                    </div>

                    <div className="flex-1 flex flex-col">
                        <span className="text-xs font-bold tracking-wider text-indigo-500 uppercase mb-2">
                            {product.category}
                        </span>
                        <h3 className="text-xl font-bold text-gray-900 mb-2 leading-tight transition-colors group-hover:text-indigo-600">
                            {product.name}
                        </h3>
                        <p className="text-gray-500 text-sm mb-6 flex-1 line-clamp-3 leading-relaxed">
                            {product.description}
                        </p>

                        <div className="flex items-center justify-between mt-auto">
                            <span className="text-2xl font-black text-gray-900">
                                ${product.price.toFixed(2)}
                            </span>
                            <button
                                onClick={() => addToCart(product)}
                                className="flex items-center gap-2 bg-gray-900 hover:bg-indigo-600 text-white font-semibold py-2.5 px-5 rounded-xl transition-all duration-300 transform active:scale-95 shadow-md hover:shadow-indigo-200"
                            >
                                <ShoppingCart className="h-4 w-4" />
                                Add
                            </button>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}

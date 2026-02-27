/**
 * BUSINESS-LOGIC/cart/services/cart.service.ts
 * Servicio de lógica de negocio para el carrito
 */

import { Cart, CartItem, AddToCartPayload, UpdateCartItemPayload } from '../types';

export class CartService {
  /**
   * Calcula el total del carrito
   */
  calculateTotal(items: CartItem[]): number {
    return items.reduce((total, item) => total + item.subtotal, 0);
  }

  /**
   * Agrega un item al carrito
   */
  addItem(cart: Cart, payload: AddToCartPayload, product: any): Cart {
    const existingItem = cart.items.find(item => item.productId === payload.productId);

    if (existingItem) {
      existingItem.quantity += payload.quantity;
      existingItem.subtotal = existingItem.price * existingItem.quantity;
    } else {
      const newItem: CartItem = {
        id: `item-${Date.now()}`,
        productId: payload.productId,
        name: product.name,
        price: product.price,
        quantity: payload.quantity,
        subtotal: product.price * payload.quantity,
      };
      cart.items.push(newItem);
    }

    cart.total = this.calculateTotal(cart.items);
    cart.updatedAt = new Date();

    return cart;
  }

  /**
   * Actualiza la cantidad de un item
   */
  updateItem(cart: Cart, payload: UpdateCartItemPayload): Cart {
    const item = cart.items.find(item => item.id === payload.itemId);

    if (item) {
      item.quantity = payload.quantity;
      item.subtotal = item.price * item.quantity;
      cart.total = this.calculateTotal(cart.items);
      cart.updatedAt = new Date();
    }

    return cart;
  }

  /**
   * Elimina un item del carrito
   */
  removeItem(cart: Cart, itemId: string): Cart {
    cart.items = cart.items.filter(item => item.id !== itemId);
    cart.total = this.calculateTotal(cart.items);
    cart.updatedAt = new Date();

    return cart;
  }

  /**
   * Limpia el carrito
   */
  clearCart(cart: Cart): Cart {
    cart.items = [];
    cart.total = 0;
    cart.updatedAt = new Date();

    return cart;
  }
}

/**
 * BUSINESS-LOGIC/cart/dto.ts
 * Data Transfer Objects para carrito
 */

import { CartItem, Cart } from './types';

export class CartItemDTO {
  constructor(
    public id: string,
    public productId: string,
    public name: string,
    public price: number,
    public quantity: number,
    public subtotal: number
  ) {}

  static fromEntity(item: CartItem): CartItemDTO {
    return new CartItemDTO(
      item.id,
      item.productId,
      item.name,
      item.price,
      item.quantity,
      item.subtotal
    );
  }
}

export class CartDTO {
  constructor(
    public id: string,
    public userId: string,
    public items: CartItemDTO[],
    public total: number,
    public createdAt: Date,
    public updatedAt: Date
  ) {}

  static fromEntity(cart: Cart): CartDTO {
    return new CartDTO(
      cart.id,
      cart.userId,
      cart.items.map(CartItemDTO.fromEntity),
      cart.total,
      cart.createdAt,
      cart.updatedAt
    );
  }
}

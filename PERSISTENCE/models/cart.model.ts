/**
 * PERSISTENCE/models/cart.model.ts
 * Modelo de datos para el carrito
 */

export interface ICartModel {
  _id?: string;
  userId: string;
  items: Array<{
    productId: string;
    name: string;
    price: number;
    quantity: number;
    subtotal: number;
  }>;
  total: number;
  createdAt: Date;
  updatedAt: Date;
}

export class CartModel {
  _id?: string;
  userId: string;
  items: Array<{
    productId: string;
    name: string;
    price: number;
    quantity: number;
    subtotal: number;
  }> = [];
  total: number = 0;
  createdAt: Date = new Date();
  updatedAt: Date = new Date();

  constructor(userId: string) {
    this.userId = userId;
  }
}

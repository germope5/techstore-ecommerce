/**
 * PERSISTENCE/models/product.model.ts
 * Modelo de datos para productos
 */

export interface IProductModel {
  _id?: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  sku: string;
  category: string;
  images?: string[];
  createdAt: Date;
  updatedAt: Date;
}

export class ProductModel {
  _id?: string;
  name: string = '';
  description: string = '';
  price: number = 0;
  stock: number = 0;
  sku: string = '';
  category: string = '';
  images?: string[];
  createdAt: Date = new Date();
  updatedAt: Date = new Date();

  constructor(
    name: string,
    description: string,
    price: number,
    sku: string,
    category: string,
    stock: number = 0
  ) {
    this.name = name;
    this.description = description;
    this.price = price;
    this.sku = sku;
    this.category = category;
    this.stock = stock;
  }
}

/**
 * PERSISTENCE/models/order.model.ts
 * Modelo de datos para las órdenes
 */

export interface IOrderModel {
  _id?: string;
  userId: string;
  orderId: string;
  items: Array<{
    productId: string;
    name: string;
    price: number;
    quantity: number;
  }>;
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  paymentStatus: 'pending' | 'approved' | 'declined';
  shippingInfo?: {
    trackingId: string;
    carrier: string;
    estimatedDelivery: Date;
  };
  createdAt: Date;
  updatedAt: Date;
}

export class OrderModel {
  _id?: string;
  userId: string;
  orderId: string;
  items: Array<any> = [];
  total: number = 0;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled' = 'pending';
  paymentStatus: 'pending' | 'approved' | 'declined' = 'pending';
  shippingInfo?: any;
  createdAt: Date = new Date();
  updatedAt: Date = new Date();

  constructor(userId: string, orderId: string) {
    this.userId = userId;
    this.orderId = orderId;
  }
}

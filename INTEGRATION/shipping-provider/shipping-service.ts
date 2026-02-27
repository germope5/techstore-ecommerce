/**
 * INTEGRATION/shipping-provider/shipping-service.ts
 * Servicio de envíos de la integración
 */

import { ShippingProviderClient } from './client';

export interface ShippingRequest {
  orderId: string;
  address: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  weight: number;
  items: number;
}

export interface ShippingResponse {
  trackingId: string;
  status: 'pending' | 'in_transit' | 'delivered' | 'error';
  estimatedDelivery: Date;
  carrier: string;
}

export class ShippingService {
  private client: ShippingProviderClient;

  constructor(client: ShippingProviderClient) {
    this.client = client;
  }

  /**
   * Crea un envío
   */
  async createShipment(request: ShippingRequest): Promise<ShippingResponse> {
    try {
      const response = await this.client.request('/shipments', 'POST', request);

      return {
        trackingId: response.trackingId,
        status: response.status,
        estimatedDelivery: new Date(response.estimatedDelivery),
        carrier: response.carrier,
      };
    } catch (error) {
      throw error;
    }
  }

  /**
   * Consulta el estado del envío
   */
  async getShippingStatus(trackingId: string): Promise<ShippingResponse> {
    try {
      const response = await this.client.request(`/shipments/${trackingId}`, 'GET');

      return {
        trackingId: response.trackingId,
        status: response.status,
        estimatedDelivery: new Date(response.estimatedDelivery),
        carrier: response.carrier,
      };
    } catch (error) {
      throw error;
    }
  }
}

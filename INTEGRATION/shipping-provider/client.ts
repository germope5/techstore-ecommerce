/**
 * INTEGRATION/shipping-provider/client.ts
 * Cliente HTTP para el proveedor de envíos
 */

export interface ShippingClientConfig {
  apiKey: string;
  apiUrl: string;
  timeout: number;
}

export class ShippingProviderClient {
  private config: ShippingClientConfig;

  constructor(config: ShippingClientConfig) {
    this.config = config;
  }

  /**
   * Realiza una petición al proveedor de envíos
   */
  async request(endpoint: string, method: string = 'POST', data?: any) {
    try {
      const response = await fetch(`${this.config.apiUrl}${endpoint}`, {
        method,
        headers: {
          'Authorization': `Bearer ${this.config.apiKey}`,
          'Content-Type': 'application/json',
        },
        body: data ? JSON.stringify(data) : undefined,
      });

      if (!response.ok) {
        throw new Error(`Shipping provider error: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      throw error;
    }
  }
}

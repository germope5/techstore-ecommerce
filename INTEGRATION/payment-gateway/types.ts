/**
 * INTEGRATION/payment-gateway/types.ts
 * Tipos para la integradora de pagos
 */

export interface PaymentRequest {
  orderId: string;
  amount: number;
  currency: string;
  cardToken: string;
  metadata?: Record<string, any>;
}

export interface PaymentResponse {
  transactionId: string;
  status: 'pending' | 'approved' | 'declined' | 'error';
  message: string;
  timestamp: Date;
}

export interface GatewayConfig {
  apiKey: string;
  apiUrl: string;
  timeout: number;
}

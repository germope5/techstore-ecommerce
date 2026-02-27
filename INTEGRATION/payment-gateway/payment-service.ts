/**
 * INTEGRATION/payment-gateway/payment-service.ts
 * Servicio de pagos de la integración
 */

import { PaymentRequest, PaymentResponse } from './types';
import { createPaymentIntent, stripe } from './client';
import { handlePaymentError } from './error-handler';

export class PaymentService {
  /**
   * Procesa un pago creando un PaymentIntent en Stripe
   */
  async processPayment(request: PaymentRequest): Promise<PaymentResponse> {
    try {
      // In a real scenario you would pass the card token/payment method ID to the intent confirmation
      const paymentIntent = await createPaymentIntent(request.amount, request.currency);

      return {
        transactionId: paymentIntent.id,
        status: paymentIntent.status === 'requires_action' || paymentIntent.status === 'succeeded' ? 'approved' : 'pending',
        message: 'Payment Intent created successfully',
        timestamp: new Date(),
      };
    } catch (error) {
      throw handlePaymentError(error);
    }
  }

  /**
   * Consulta el estado de un pago
   */
  async getPaymentStatus(transactionId: string): Promise<PaymentResponse> {
    try {
      const intent = await stripe.paymentIntents.retrieve(transactionId);

      let status: 'approved' | 'declined' | 'pending' | 'error' = 'pending';
      if (intent.status === 'succeeded') status = 'approved';
      if (intent.status === 'canceled' || intent.status === 'requires_payment_method') status = 'declined';

      return {
        transactionId: intent.id,
        status,
        message: `Status is ${intent.status}`,
        timestamp: new Date(),
      };
    } catch (error) {
      throw handlePaymentError(error);
    }
  }

  /**
   * Reembolsa un pago
   */
  async refundPayment(transactionId: string): Promise<PaymentResponse> {
    try {
      const refund = await stripe.refunds.create({
        payment_intent: transactionId,
      });

      return {
        transactionId: refund.id,
        status: refund.status === 'succeeded' ? 'approved' : 'pending',
        message: `Refund status is ${refund.status}`,
        timestamp: new Date(),
      };
    } catch (error) {
      throw handlePaymentError(error);
    }
  }
}


/**
 * INTEGRATION/payment-gateway/error-handler.ts
 * Manejador de errores del gateway de pagos
 */

export class PaymentGatewayError extends Error {
  constructor(
    public code: string,
    message: string,
    public transactionId?: string
  ) {
    super(message);
    this.name = 'PaymentGatewayError';
  }
}

export function handlePaymentError(error: any): PaymentGatewayError {
  if (error instanceof PaymentGatewayError) {
    return error;
  }

  if (error.response?.data?.error) {
    return new PaymentGatewayError(
      error.response.data.error.code,
      error.response.data.error.message,
      error.response.data.transactionId
    );
  }

  return new PaymentGatewayError(
    'UNKNOWN_ERROR',
    error.message || 'Error desconocido en el gateway de pagos'
  );
}

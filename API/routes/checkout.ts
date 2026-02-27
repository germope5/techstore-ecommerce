/**
 * API/routes/checkout.ts
 * Rutas del checkout
 */

export interface CheckoutRoute {
  method: string;
  path: string;
  handler: string;
}

export const checkoutRoutes: CheckoutRoute[] = [
  { method: 'POST', path: '/checkout', handler: 'initiateCheckout' },
  { method: 'GET', path: '/checkout/:orderId', handler: 'getCheckoutStatus' },
  { method: 'POST', path: '/checkout/:orderId/confirm', handler: 'confirmCheckout' },
  { method: 'POST', path: '/checkout/:orderId/cancel', handler: 'cancelCheckout' },
];

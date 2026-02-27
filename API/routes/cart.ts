/**
 * API/routes/cart.ts
 * Rutas del carrito
 */

export interface CartRoute {
  method: string;
  path: string;
  handler: string;
}

export const cartRoutes: CartRoute[] = [
  { method: 'GET', path: '/cart', handler: 'getCart' },
  { method: 'POST', path: '/cart/items', handler: 'addItem' },
  { method: 'PUT', path: '/cart/items/:itemId', handler: 'updateItem' },
  { method: 'DELETE', path: '/cart/items/:itemId', handler: 'deleteItem' },
  { method: 'DELETE', path: '/cart', handler: 'clearCart' },
];

/**
 * API/routes/products.ts
 * Rutas de productos
 */

export interface ProductRoute {
  method: string;
  path: string;
  handler: string;
}

export const productRoutes: ProductRoute[] = [
  { method: 'GET', path: '/products', handler: 'listProducts' },
  { method: 'GET', path: '/products/:productId', handler: 'getProduct' },
  { method: 'POST', path: '/products', handler: 'createProduct' },
  { method: 'PUT', path: '/products/:productId', handler: 'updateProduct' },
  { method: 'DELETE', path: '/products/:productId', handler: 'deleteProduct' },
];

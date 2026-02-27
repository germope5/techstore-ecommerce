/**
 * API/middleware/error-handler.ts
 * Middleware para manejo de errores
 */

export interface ErrorResponse {
  status: number;
  message: string;
  error?: any;
  timestamp: Date;
}

export function errorHandler(error: any): ErrorResponse {
  return {
    status: error.status || 500,
    message: error.message || 'Error interno del servidor',
    error: process.env.NODE_ENV === 'development' ? error : undefined,
    timestamp: new Date(),
  };
}

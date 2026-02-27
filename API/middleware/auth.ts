/**
 * API/middleware/auth.ts
 * Middleware para autenticación
 */

export interface AuthRequest {
  headers?: {
    authorization?: string;
  };
  user?: {
    id: string;
    email: string;
  };
}

export function authMiddleware(request: AuthRequest): boolean {
  const token = request.headers?.authorization?.replace('Bearer ', '');
  
  if (!token) {
    return false;
  }

  // TODO: Validar token con servicio de autenticación
  return true;
}

/**
 * BUSINESS-LOGIC/cart/validators/cart.validator.ts
 * Validadores para operaciones del carrito
 */

import { AddToCartPayload, UpdateCartItemPayload } from '../types';

export class CartValidator {
  /**
   * Valida el payload para agregar item al carrito
   */
  static validateAddToCartPayload(payload: AddToCartPayload): { valid: boolean; errors: string[] } {
    const errors: string[] = [];

    if (!payload.productId || payload.productId.trim() === '') {
      errors.push('El ID del producto es requerido');
    }

    if (!Number.isInteger(payload.quantity) || payload.quantity <= 0) {
      errors.push('La cantidad debe ser un número entero positivo');
    }

    if (payload.quantity > 999) {
      errors.push('La cantidad máxima es 999');
    }

    return {
      valid: errors.length === 0,
      errors,
    };
  }

  /**
   * Valida el payload para actualizar item del carrito
   */
  static validateUpdateCartItemPayload(payload: UpdateCartItemPayload): { valid: boolean; errors: string[] } {
    const errors: string[] = [];

    if (!payload.itemId || payload.itemId.trim() === '') {
      errors.push('El ID del item es requerido');
    }

    if (!Number.isInteger(payload.quantity) || payload.quantity < 0) {
      errors.push('La cantidad debe ser un número entero no negativo');
    }

    if (payload.quantity > 999) {
      errors.push('La cantidad máxima es 999');
    }

    return {
      valid: errors.length === 0,
      errors,
    };
  }
}

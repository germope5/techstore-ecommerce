# BUSINESS-LOGIC Layer

Capa que encapsula las reglas de negocio, validaciones y la orquestación central de la aplicación, manteniéndola agnóstica a la infraestructura.

## Estructura

- **services/**: Casos de uso de la aplicación (Manejo del Carrito, Checkout, Gestión de Productos).
- **validators/**: Reglas de validación de datos implementadas usando **Zod** para garantizar seguridad de tipos de un extremo a otro.
- **errors/**: Definición de errores de dominio personalizados (ej. `ProductNotFoundError`, `InsufficientStockError`).
- **types/**: Interfaces del dominio puro que rigen a toda la aplicación.

## Responsabilidades

- Evitar que dependencias de frameworks (Express o Next.js) ensucien las reglas del sistema.
- Validar rigurosamente los inputs (usando Zod schemas) antes de pasarlos a la base de datos (Prisma).
- Implementar la lógica del Checkout invocando a `INTEGRATION/payment-gateway` antes de afectar dependencias de `PERSISTENCE`.

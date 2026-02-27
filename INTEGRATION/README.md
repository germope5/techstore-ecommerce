# INTEGRATION Layer

Capa dedicada a la interacción con SDKs de terceros e Infraestructura Externa. Implementada mediante el uso de clientes *Singleton*.

## Integraciones Oficiales Actuales

### 1. Payment Gateway (Stripe)
- **Ubicación:** `payment-gateway/`
- **Responsabilidad:** Gestionar variables de tarjetas de crédito y procesar autorizaciones, cancelaciones y reembolsos.
- **Implementación:** Archivo `client.ts` encapsula el SDK de `stripe` generando un `PaymentIntent` para el pago.

### 2. Shipping & Comms Provider (Resend)
- **Ubicación:** `shipping-provider/`
- **Responsabilidad:** Manejar los correos transaccionales (Acuses de Recibo y Órdenes Despachadas).
- **Implementación:** Archivo `resend-client.ts` usando la SDK de `resend` para disparar emails con templates HTML luego del checkout exitoso.

## Responsabilidades Globales de la Capa

- Centralizar las API Keys (capturadas vía `app-config.ts` y `.env`).
- Manejar tiempos de espera (timeouts) en caso de que los servicios de terceros decaigan.
- Enmascarar la librería externa devolviendo únicamente Interfaces tipadas estándar a nuestra Lógica de Negocio.

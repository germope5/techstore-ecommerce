# API Layer (Backend Express.js)

API REST que expone las funcionalidades del backend. Actualmente potenciado por **Express.js** corriendo en el puerto `3333`.

## Estructura

- **routes/**: Definición de endpoints (Cart, Products, Checkout)
- **middleware/**: Middleware para validación (ej. Cors, parser JSON y Zod), autenticación y manejo de errores.

## Responsabilidades

- Recibir y validar solicitudes HTTP.
- Orquestar llamadas hacia el dominio (`BUSINESS-LOGIC`) y acceso a base de datos externa.
- Manejar middlewares (Errores, Auth, Body Parsing).
- Retornar respuestas formateadas asegurando la capa de seguridad.

## Rutas Principales

- `/api/cart` - Gestión del carrito de compras.
- `/api/products` - Listado dinámico de productos.
- `/api/checkout` - Proceso de compra conectado a Stripe.

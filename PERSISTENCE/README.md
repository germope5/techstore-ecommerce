# PERSISTENCE Layer (PostgreSQL & Prisma)

Acceso a datos y persistencia en base de datos. Toda la infraestructura relacional es gestionada a través del ORM **Prisma** contra un servicio de **PostgreSQL** (`Puerto 5432`).

## Estructura

- **prisma/**: Contiene `schema.prisma` donde se visualizan y definen de manera declarativa los modelos reales (Products, Orders, OrderItems).
- **repositories/**: Data Access Objects (DAO). Implementación del patrón repositorio separando Prisma del controlador final.
- **models/**: Esquemas y tipados internos si se requiere validación propia.
- **dto/**: Data Transfer Objects para validaciones antes de impactar DB.

## Responsabilidades

- Asegurar el acceso eficiente a la base de datos a través de Prisma Client.
- Proveer un Mapeo Objeto-Relacional estricto con TypeScript.
- Garantizar la integridad referencial (ej., Órdenes ligadas estrictamente a Productos).
- Manejo de transacciones ACID en checkout.

## Uso Rápido
- Para generar el cliente: `npx prisma generate`
- Para subir cambios a la BD: `npx prisma db push` o `npx prisma migrate dev`

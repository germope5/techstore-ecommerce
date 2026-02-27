# SHARED Layer

Código, utilidades y configuraciones compartidas a lo largo de todas las capas del proyecto. 

## Estructura

- **utils/**: Funciones puras compartidas (formateo de moneda, generación de IDs, cálculos de impuestos).
- **constants/**: Valores fijos e inmutables del dominio (Variables de Sistema, Configuraciones Globales).
- **config/**: Exposición del archivo `app-config.ts` que centraliza e interpola el uso del `.env`.

## Responsabilidades Globales

- Asegurar que variables sensibles (Bases de datos, SDK Keys de Stripe/Resend) jamás sean importadas de forma insegura. Para esto, se requiere que **todo consumo de ambiente corra por `app-config.ts`**.
- Mantener herramientas agnósticas (Loggers, formatters) que el Frontend (`PRESENTATION/web`) o el Backend (`API/`) puedan importar sin problemas de acoplamiento.

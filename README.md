

# Tienda Online API - Práctica TAW-251

Este proyecto es una API REST desarrollada con **NestJS**, **TypeORM** y **PostgreSQL** para la gestión de una tienda online. Implementa una arquitectura en N-capas (Controller -> Service -> Repository) y cumple con los requerimientos técnicos de la práctica TAW-251.

## Requisitos Previos

*   **Node.js** (v18 o superior)
*   **PostgreSQL** (v14 o superior)
*   Un gestor de base de datos (pgAdmin, DBeaver o similar)

## Instalación y Configuración

1.  **Clonar el proyecto e instalar dependencias:**
    ```bash
    npm install
    ```

2.  **Configuración de la Base de Datos:**
    Para facilitar la revisión, la conexion se encuentra configurada directamente en el `app.module.ts`. Asegúrese de crear una base de datos en PostgreSQL con los siguientes parámetros (o ajustarlos en el código):
    *   **Host:** `localhost`
    *   **Port:** `5432`
    *   **Username:** `postgres`
    *   **Password:** `RosmerY06011996`
    *   **Database:** `pracAuxiliatura`

3.  **Ejecutar la aplicación:**
    ```bash
    npm run start:dev
    ```

## Documentación (Scalar)

Siguiendo los requerimientos funcionales, todos los endpoints han sido documentados. Una vez que el servidor esté corriendo, puede acceder a la documentación interactiva en:

 **[http://localhost:3000/docs](http://localhost:3000/docs)**

---

## Arquitectura y Entidades

El sistema implementa las siguientes relaciones clave solicitadas en el diagrama Entidad-Relación:

*   **1:N Categoria → Producto:** Una categoría contiene múltiples productos.
*   **1:N Cliente → Orden:** Un cliente puede realizar múltiples órdenes de compra.
*   **N:M Orden ↔ Producto:** Implementada mediante la tabla intermedia **`orden_producto`** (alias "Incluye"), la cual registra atributos adicionales como `cantidad` y `precio_unitario`.

### Módulos Principales:
*   `/clientes`: Gestión de datos de clientes.
*   `/categorias`: Incluye la obtención de categorías con su lista de productos.
*   `/productos`: Gestión de catálogo con validación de stock.
*   `/ordenes`: Gestión de pedidos asociados a clientes.
*   `/orden_producto`: Operaciones escalares para agregar o quitar productos de una orden específica.

## Criterios de Evaluación Cumplidos

1.  **Validaciones:** Uso estricto de `class-validator` en todos los DTOs.
2.  **Excepciones:** Manejo de errores mediante `NotFoundException` con mensajes descriptivos.
3.  **Soft Delete:** Implementación de `@DeleteDateColumn` para un borrado lógico de la información.
4.  **Scalar:** Interfaz de documentación completa con descripciones de Body y Responses.


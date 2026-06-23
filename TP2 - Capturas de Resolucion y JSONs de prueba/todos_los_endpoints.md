# Todos los Endpoints de la API

## Categorias

| Metodo | Endpoint                    | Query Params       | Body (JSON)                          |
|--------|-----------------------------|--------------------|--------------------------------------|
| POST   | `/categorias`               | -                  | `JSONs de Categoria/POST_create_categoria.json` |
| GET    | `/categorias`               | `?skip=0&limit=10` | -                                    |
| GET    | `/categorias/{id}`          | -                  | -                                    |
| PUT    | `/categorias/{id}`          | -                  | `JSONs de Categoria/PUT_update_categoria.json` |
| PUT    | `/categorias/{id}/desactivar` | -                | -                                    |

## Productos

| Metodo | Endpoint                    | Query Params       | Body (JSON)                          |
|--------|-----------------------------|--------------------|--------------------------------------|
| POST   | `/productos`                | -                  | `JSONs de Producto/POST_create_producto.json` |
| GET    | `/productos`                | `?skip=0&limit=10` | -                                    |
| GET    | `/productos/{id}`           | -                  | -                                    |
| PUT    | `/productos/{id}`           | -                  | `JSONs de Producto/PUT_update_producto.json` |
| PUT    | `/productos/{id}/desactivar` | -                | -                                    |
| GET    | `/productos/{id}/stock`     | -                  | -                                    |

## Clientes

| Metodo | Endpoint                    | Query Params       | Body (JSON)                          |
|--------|-----------------------------|--------------------|--------------------------------------|
| POST   | `/clientes`                 | -                  | `JSONs de Cliente/POST_create_cliente.json` |
| GET    | `/clientes`                 | `?skip=0&limit=10` | -                                    |
| GET    | `/clientes/{id}`            | -                  | -                                    |
| PUT    | `/clientes/{id}`            | -                  | `JSONs de Cliente/PUT_update_cliente.json` |
| PUT    | `/clientes/{id}/promover`   | -                  | -                                    |
| PUT    | `/clientes/{id}/degradar`   | -                  | -                                    |
| PUT    | `/clientes/{id}/desactivar` | -                  | -                                    |

## Orden de prueba sugerido

1. **POST /categorias** (crear 2-3 categorias: MUE-01, ELE-01, LIM-01)
2. **POST /productos** (crear productos vinculados a esas categorias)
3. **POST /clientes** (crear cliente BASICO)
4. **GET con filtros** (listar, ver detalle)
5. **PUT /clientes/{id}/promover** (cambiar a PREMIUM)
6. **PUT /clientes/{id}/degradar** (volver a BASICO)
7. **PUT /{recurso}/{id}/desactivar** (soft delete)
8. **GET /productos/{id}/stock** (verificar estado de stock)

## Notas

- `categoria` en el body de producto usa el formato `AAA-99` (ej: `MUE-01`)
- `privilegio` acepta: `BASICO`, `PREMIUM`, `VIP`
- El CRUD usa `PUT` (no PATCH) para actualizaciones totales

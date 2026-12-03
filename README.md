# API Posts

API HTTP para la gestion de posts, construida con NestJS, TypeScript, PostgreSQL y Sequelize.

## Tecnologias

- Node.js `>=22 <25` y pnpm
- NestJS 11 / TypeScript
- PostgreSQL y Sequelize
- `class-validator` para validacion de solicitudes

## Requisitos previos

- Node.js 22, 23 o 24
- pnpm
- Una base de datos PostgreSQL

## Inicio rapido

1. Instala las dependencias:

   ```bash
   pnpm install
   ```

2. Crea tu archivo de entorno a partir del ejemplo:

   ```powershell
   Copy-Item .env.example .env
   ```

3. Completa las variables de PostgreSQL en `.env`.

4. Crea la base de datos indicada en `DB_NAME` y aplica la migracion:

   ```bash
   pnpm migration:run
   ```

5. Inicia el servidor en modo desarrollo:

   ```bash
   pnpm start:dev
   ```

La API queda disponible en `http://localhost:3000/api-posts` de forma predeterminada. El puerto se cambia con `PORT`.

## Endpoints

| Metodo | Ruta | Descripcion | Respuesta |
| --- | --- | --- | --- |
| `POST` | `/api-posts/posts` | Crea un post | El post creado |
| `GET` | `/api-posts/posts` | Lista todos los posts | `{ "posts": [...] }` |
| `DELETE` | `/api-posts/posts/:id` | Elimina un post por UUID | El post eliminado |

### Crear un post

```http
POST /api-posts/posts
description-Type: application/json

{
  "name": "Mi primer post",
  "description": "Contenido del post"
}
```

Respuesta `201`:

```json
{
  "id": "019b7c1e-...",
  "name": "Mi primer post",
  "description": "Contenido del post",
  "created_at": "2026-12-03T10:00:00.000Z",
  "updated_at": "2026-12-03T10:00:00.000Z"
}
```

### Listar posts

```http
GET /api-posts/posts
```

Respuesta `200`:

```json
{
  "posts": [
    {
      "id": "019b7c1e-...",
      "name": "Mi primer post",
      "description": "Contenido del post",
      "created_at": "2026-12-03T10:00:00.000Z",
      "updated_at": "2026-12-03T10:00:00.000Z"
    }
  ]
}
```

### Eliminar un post

```http
DELETE /api-posts/posts/019b7c1e-...
```

Respuesta `200`: el post eliminado con la misma estructura anterior. Si el UUID no existe responde `404` con `code: "NOT_FOUND"`.

## Configuracion

Las variables de base de datos son obligatorias al iniciar la aplicacion.

| Variable | Descripcion |
| --- | --- |
| `NODE_ENV` | Entorno: `development`, `production`, `test` o `local`. Por defecto: `development`. |
| `PORT` | Puerto HTTP. Por defecto: `3000`. |
| `DB_HOST` | Host de PostgreSQL. |
| `DB_PORT` | Puerto de PostgreSQL. |
| `DB_USER` | Usuario de PostgreSQL. |
| `DB_PASSWORD` | Contrasena de PostgreSQL. |
| `DB_NAME` | Nombre de la base de datos. |

No subas `.env` al repositorio.

## Validacion y errores

Las solicitudes se transforman y validan globalmente. Los campos no declarados en su DTO son rechazados. Los errores tienen esta forma:

```json
{
  "code": "VALIDATION_ERROR",
  "message": ["name: name should not be empty"],
  "details": [
    {
      "field": "name",
      "rule": "isNotEmpty",
      "message": "name should not be empty"
    }
  ]
}
```

## Estructura

```text
src/
├── modules/posts/            # controller, service, repository, model, DTOs y mapper
├── infrastructure/database/ # PostgreSQL/Sequelize, migraciones y mapper de resultados
├── common/                  # excepciones, filtros, pipes y utilidades compartidas
├── shared/                  # enums e interfaces transversales
├── config/                  # configuracion y validacion de variables de entorno
├── app.module.ts
└── main.ts
```

## Base de datos

Sequelize no sincroniza modelos automaticamente (`synchronize: false`), por lo tanto todo cambio de esquema debe ser una migracion. Las migraciones viven en `src/infrastructure/database/sequelize-cli/migrations/`.

```bash
# Crear una migracion vacia
pnpm migration:generate -- <nombre>

# Aplicar o revertir en el entorno development
pnpm migration:run
pnpm migration:undo
pnpm migration:undo:all
```

## Scripts utiles

```bash
pnpm start          # Servidor Nest
pnpm start:dev      # Servidor con recarga
pnpm build          # Compilacion a dist/
pnpm start:prod     # Ejecuta dist/main
pnpm lint           # ESLint con correcciones automaticas
pnpm format         # Prettier en src/
```

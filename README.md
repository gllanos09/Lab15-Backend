# Backend Marketplace — Laboratorio 15 (DAWA)

API REST en Node.js + Express + Sequelize (MySQL) para el mini marketplace.

## Requisitos

- Node 18.18 o superior
- Base de datos MySQL (Railway en producción)

## Instalación

```bash
npm install
cp .env.example .env   # completar con las credenciales de la base de datos
npm run dev
```

El servidor queda en `http://localhost:3001`.

## Variables de entorno

| Variable | Descripción |
|---|---|
| `DB_HOST` | Host de MySQL |
| `DB_PORT` | Puerto de MySQL |
| `DB_NAME` | Nombre de la base de datos |
| `DB_USER` | Usuario |
| `DB_PASSWORD` | Contraseña |
| `PORT` | Puerto del servidor (3001) |
| `JWT_SECRET` | Clave para firmar los tokens |
| `JWT_EXPIRES_IN` | Vigencia del token (2h) |
| `FRONTEND_URL` | Dominio del frontend en Vercel, permitido por CORS |

## Datos de prueba

```bash
npm run seed
```

Crea los roles, las categorías, los productos y dos usuarios:

| Rol | Email | Contraseña |
|---|---|---|
| ADMIN | admin@marketplace.com | admin123 |
| CUSTOMER | cliente@marketplace.com | cliente123 |

También está disponible `script.sql` con los mismos datos en SQL puro.

## Modelo de datos

- **roles**: ADMIN, CUSTOMER
- **users**: pertenece a un rol, contraseña cifrada con bcrypt
- **categories**: catálogo de categorías
- **products**: incluye `CategoryId` e `imageUrl`

## Endpoints

### Autenticación

| Método | Ruta | Acceso |
|---|---|---|
| POST | `/api/auth/register` | Público (crea CUSTOMER) |
| POST | `/api/auth/login` | Público |
| GET | `/api/auth/perfil` | Autenticado |

### Productos

| Método | Ruta | Acceso |
|---|---|---|
| GET | `/api/products` | Público (filtro `?categoryId=`) |
| GET | `/api/products/:id` | Público |
| POST | `/api/products` | ADMIN |
| PUT | `/api/products/:id` | ADMIN |
| DELETE | `/api/products/:id` | ADMIN |

### Categorías

| Método | Ruta | Acceso |
|---|---|---|
| GET | `/api/categories` | Público |
| GET | `/api/categories/:id` | Público |
| POST | `/api/categories` | ADMIN |
| DELETE | `/api/categories/:id` | ADMIN |

Las rutas protegidas esperan la cabecera `Authorization: Bearer <token>`.

## CORS

`src/app.js` acepta `http://localhost:3000`, el dominio definido en `FRONTEND_URL`
y cualquier subdominio `*.vercel.app`.

## Despliegue en Render

1. Crear un Web Service apuntando a este repositorio.
2. Build: `npm install` — Start: `npm start`.
3. Cargar las variables de entorno de la tabla anterior.

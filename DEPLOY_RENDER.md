# Despliegue en Render

El proyecto queda con dos servicios y una base de datos:

| Recurso | Tipo | URL esperada |
|---|---|---|
| `gea-api` | Web Service (Python) | `https://gea-api.onrender.com` |
| `gea-frontend` | Static Site (React/Vite) | `https://gea-frontend-kbye.onrender.com` |
| `gea-db` | PostgreSQL | interna de Render |

## 1. Subir el proyecto

1. Sube el repositorio a GitHub.
2. En Render entra a **New > Blueprint**.
3. Selecciona el repositorio. Render lee el archivo `render.yaml` de la raíz.
4. Aplica los cambios y espera a que terminen los dos despliegues.

El Blueprint crea la base PostgreSQL y pasa su URL al backend en
`GEA_DATABASE_URL`. La aplicación acepta tanto `postgres://...` como
`postgresql://...` y la convierte al driver `psycopg`.

## 2. Variables importantes

Si Render le cambia el nombre a algún servicio, actualiza estas dos partes:

- En `render.yaml`, la regla `/api/*` debe apuntar al backend real.
- En `render.yaml`, `GEA_CORS_ORIGINS` debe tener la URL real del frontend
  (y la del backend, por si el proxy reenvía el encabezado `Origin`).

| Variable | Valor en Render |
|---|---|
| `GEA_DATABASE_URL` | la entrega Render desde `gea-db` |
| `GEA_CORS_ORIGINS` | `https://gea-frontend-kbye.onrender.com,https://gea-api.onrender.com` |
| `GEA_SECURE_COOKIES` | `true` |
| `GEA_SESSION_SAMESITE` | `lax` |
| `GEA_SEED_DEMO` | `true` solo para la demo |

## 3. Por qué el frontend usa `/api/v1`

`onrender.com` está en la lista de dominios públicos (Public Suffix List).
Por eso, si el frontend llama directamente a `https://gea-api.onrender.com`,
el navegador trata la petición como de otro sitio y puede bloquear la cookie
de sesión.

La solución simple es la regla de rewrite de `render.yaml`:

```text
https://gea-frontend-kbye.onrender.com/api/v1/...  ->  https://gea-api.onrender.com/api/v1/...
```

El navegador solo habla con el dominio del frontend y la cookie funciona como
same-origin. Por eso `VITE_API_URL` queda como `/api/v1`, no como la URL
completa del backend.

Si algún día usas dominios propios (por ejemplo `app.tudominio.com` y
`api.tudominio.com`), puedes llamar a la API directamente y cambiar
`GEA_SESSION_SAMESITE` a `none` si hace falta.

## 4. Datos de demostración

Con `GEA_SEED_DEMO=true`, el primer arranque crea las áreas, salones, sesiones
y usuarios de prueba. Después de entrar puedes cambiar `GEA_SEED_DEMO` a
`false` y volver a desplegar; los datos ya creados se conservan.

Las cuentas demo están en el README principal. Si el proyecto va a quedar
público, cambia esas contraseñas desde el panel de coordinación.

## 5. Si prefieres configurarlo a mano

**Backend**

- New > Web Service > Python 3.
- Root Directory: `Backend`
- Build Command: `pip install -r requirements.txt`
- Start Command: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
- Health Check Path: `/health`
- Variable `PYTHON_VERSION`: `3.11.9`
- Crea una base PostgreSQL y copia su **Internal Database URL** en
  `GEA_DATABASE_URL`. La app la normaliza sola.

**Frontend**

- New > Static Site.
- Root Directory: `Frontend`
- Build Command: `npm ci && npm run build`
- Publish Directory: `dist`
- Variable `VITE_API_URL`: `/api/v1`
- Rewrites:
  - `/api/*` -> `https://gea-api.onrender.com/api/*`
  - `/*` -> `/index.html`

## 6. Si sale `403 Origen no permitido`

El backend solo acepta peticiones de escritura desde los orígenes de
`GEA_CORS_ORIGINS`. Si Render le puso un sufijo a la URL del frontend, hay que
usar esa URL exacta. En este proyecto quedó:

```text
GEA_CORS_ORIGINS=https://gea-frontend-kbye.onrender.com,https://gea-api.onrender.com
```

Si cambia la URL, actualiza esa variable en **gea-api > Environment** y guarda
para que Render vuelva a desplegar.

## 7. Notas del plan gratuito

- El Web Service gratuito se suspende tras un tiempo sin uso; la primera
  petición puede tardar en responder.
- El PostgreSQL gratuito de Render expira a los 30 días. Revisa la fecha en el
  dashboard o usa una base gratuita externa como Neon o Supabase si necesitas
  que dure más.
- El frontend estático no se suspende.

## 8. Probar sin cambiar el entorno local

El proyecto sigue funcionando con SQLite localmente. No necesitas PostgreSQL
para desarrollar ni para ejecutar las pruebas:

```bash
cd Backend
.venv\Scripts\python.exe -m pytest
```

Si solo tienes datos de prueba, no hace falta migrar nada: el seed los crea en
PostgreSQL. Si tienes datos reales en `Backend/gea.db`, hay que exportarlos e
importarlos con un script aparte antes de apagar la versión SQLite.

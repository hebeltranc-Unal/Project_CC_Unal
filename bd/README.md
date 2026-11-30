# Base de datos

Esta carpeta guarda los scripts SQL de referencia para PostgreSQL.

## Importante

En Render **no necesitas ejecutar estos archivos**. El `render.yaml` crea la
base `gea-db` y el backend crea las tablas automáticamente al arrancar con
SQLAlchemy (`Backend/app/db/init_db.py`).

El código real de conexión y datos está en:

- `Backend/app/db/session.py`: conexión a PostgreSQL o SQLite.
- `Backend/app/db/init_db.py`: creación de tablas.
- `Backend/app/db/seed.py`: datos de demostración.
- `Backend/app/models/`: definición de las tablas.

## Archivos

- `schema.sql`: estructura de las tablas para PostgreSQL, como referencia.
  Usa `CREATE TABLE IF NOT EXISTS`, así que no borra datos si se ejecuta
  sobre una base que ya tiene las tablas.

## Datos de demostración

Los datos iniciales están en `Backend/app/db/seed.py`, no en SQL, porque las
contraseñas se guardan con Argon2 y las fechas se calculan al arrancar.

## Si quieres crear las tablas manualmente

Puedes usar el comando `psql` que muestra Render en la sección **Connect** de
la base `gea-db` y ejecutar:

```bash
psql "postgresql://..." -f bd/schema.sql
```

La aplicación seguirá funcionando: al arrancar verifica las tablas y solo crea
las que falten.


CREATE TABLE IF NOT EXISTS areas (
    id SERIAL NOT NULL,
    nombre VARCHAR(80) NOT NULL,
    PRIMARY KEY (id)
);
CREATE UNIQUE INDEX IF NOT EXISTS ix_areas_nombre ON areas (nombre);

CREATE TABLE IF NOT EXISTS mensajes_contacto (
    id SERIAL NOT NULL,
    nombre VARCHAR(120) NOT NULL,
    correo VARCHAR(160) NOT NULL,
    mensaje TEXT NOT NULL,
    creado_en TIMESTAMP WITHOUT TIME ZONE NOT NULL,
    PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS salones (
    id VARCHAR(50) NOT NULL,
    nombre VARCHAR(120) NOT NULL,
    capacidad INTEGER NOT NULL,
    PRIMARY KEY (id),
    UNIQUE (nombre)
);

CREATE TABLE IF NOT EXISTS usuarios (
    id VARCHAR(50) NOT NULL,
    nombre VARCHAR(120) NOT NULL,
    correo VARCHAR(160) NOT NULL,
    rol VARCHAR(20) NOT NULL,
    programa VARCHAR(120) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    disponibilidad VARCHAR(120) NOT NULL,
    materias JSON NOT NULL,
    activo BOOLEAN NOT NULL,
    PRIMARY KEY (id)
);
CREATE INDEX IF NOT EXISTS ix_usuarios_nombre ON usuarios (nombre);
CREATE UNIQUE INDEX IF NOT EXISTS ix_usuarios_correo ON usuarios (correo);
CREATE INDEX IF NOT EXISTS ix_usuarios_rol ON usuarios (rol);

CREATE TABLE IF NOT EXISTS sesiones (
    id VARCHAR(60) NOT NULL,
    titulo VARCHAR(180) NOT NULL,
    asignatura VARCHAR(120) NOT NULL,
    area_id INTEGER NOT NULL,
    tutor_id VARCHAR(50) NOT NULL,
    fecha TIMESTAMP WITHOUT TIME ZONE NOT NULL,
    duracion_min INTEGER NOT NULL,
    modalidad VARCHAR(20) NOT NULL,
    ubicacion VARCHAR(180) NOT NULL,
    salon_id VARCHAR(50),
    cupo_maximo INTEGER NOT NULL,
    descripcion TEXT NOT NULL,
    imagen VARCHAR(500) NOT NULL,
    tipo VARCHAR(20) NOT NULL,
    creada_en TIMESTAMP WITHOUT TIME ZONE NOT NULL,
    PRIMARY KEY (id),
    FOREIGN KEY (area_id) REFERENCES areas (id),
    FOREIGN KEY (tutor_id) REFERENCES usuarios (id),
    FOREIGN KEY (salon_id) REFERENCES salones (id)
);
CREATE INDEX IF NOT EXISTS ix_sesiones_tipo ON sesiones (tipo);
CREATE INDEX IF NOT EXISTS ix_sesiones_tutor_id ON sesiones (tutor_id);
CREATE INDEX IF NOT EXISTS ix_sesiones_fecha ON sesiones (fecha);
CREATE INDEX IF NOT EXISTS ix_sesiones_asignatura ON sesiones (asignatura);
CREATE INDEX IF NOT EXISTS ix_sesiones_area_id ON sesiones (area_id);

CREATE TABLE IF NOT EXISTS sesiones_auth (
    id VARCHAR(36) NOT NULL,
    usuario_id VARCHAR(50) NOT NULL,
    token_hash VARCHAR(64) NOT NULL,
    creada_en TIMESTAMP WITHOUT TIME ZONE NOT NULL,
    expira_en TIMESTAMP WITHOUT TIME ZONE NOT NULL,
    ultimo_uso TIMESTAMP WITHOUT TIME ZONE NOT NULL,
    revocada_en TIMESTAMP WITHOUT TIME ZONE,
    ip VARCHAR(64) NOT NULL,
    user_agent VARCHAR(255) NOT NULL,
    PRIMARY KEY (id),
    FOREIGN KEY (usuario_id) REFERENCES usuarios (id)
);
CREATE UNIQUE INDEX IF NOT EXISTS ix_sesiones_auth_token_hash
    ON sesiones_auth (token_hash);
CREATE INDEX IF NOT EXISTS ix_sesiones_auth_usuario_id
    ON sesiones_auth (usuario_id);

CREATE TABLE IF NOT EXISTS inscripciones (
    id SERIAL NOT NULL,
    estudiante_id VARCHAR(50) NOT NULL,
    sesion_id VARCHAR(60) NOT NULL,
    fecha TIMESTAMP WITHOUT TIME ZONE NOT NULL,
    estado VARCHAR(20) NOT NULL,
    PRIMARY KEY (id),
    CONSTRAINT uq_inscripcion_estudiante_sesion
        UNIQUE (estudiante_id, sesion_id),
    FOREIGN KEY (estudiante_id) REFERENCES usuarios (id),
    FOREIGN KEY (sesion_id) REFERENCES sesiones (id)
);
CREATE INDEX IF NOT EXISTS ix_inscripciones_sesion_id
    ON inscripciones (sesion_id);
CREATE INDEX IF NOT EXISTS ix_inscripciones_estudiante_id
    ON inscripciones (estudiante_id);

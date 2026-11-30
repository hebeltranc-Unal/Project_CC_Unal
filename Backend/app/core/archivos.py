from pathlib import Path
from tempfile import gettempdir
from uuid import uuid4


def crear_txt_inscripciones(inscripciones: list[dict]) -> Path:
    """Escribe el listado de inscripciones en un TXT temporal."""
    ruta = Path(gettempdir()) / f"inscripciones-gea-{uuid4().hex}.txt"

    with open(ruta, "w", encoding="utf-8") as archivo:
        archivo.write("INSCRIPCIONES GEA\n")
        archivo.write("=" * 60 + "\n")
        archivo.write(f"Total de inscripciones: {len(inscripciones)}\n")
        archivo.write("=" * 60 + "\n\n")

        for fila in inscripciones:
            archivo.write(f"Estudiante: {fila.get('name', '')}\n")
            archivo.write(f"Correo: {fila.get('email', '')}\n")
            archivo.write(f"Programa: {fila.get('program', '')}\n")
            archivo.write(f"Sesión: {fila.get('sessionTitle', '')}\n")
            archivo.write(f"Área: {fila.get('area', '')}\n")
            archivo.write(f"Fecha de inscripción: {fila.get('date', '')}\n")
            archivo.write(f"Estado: {fila.get('status', '')}\n")
            archivo.write("-" * 60 + "\n")

    return ruta

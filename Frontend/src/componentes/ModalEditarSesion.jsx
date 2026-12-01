import { useState } from "react";
import { fechaParaInput, horaParaInput } from "../utilidades/fechas";
import BotonCerrar from "./BotonCerrar";
import ListaDesplegable from "./ListaDesplegable";
import Modal from "./Modal";

const DURACIONES = [
  { valor: "60", texto: "60 min" },
  { valor: "90", texto: "90 min" },
  { valor: "120", texto: "120 min" },
];

export default function ModalEditarSesion({
  fila,
  tutores,
  areas = [],
  alCerrar,
  alGuardar,
}) {
  const [datos, setDatos] = useState({
    titulo: fila.title,
    asignatura: fila.subject,
    area: fila.area || "Matemáticas",
    tutorId: fila.tutorId || "",
    modalidad: fila.modality || "presencial",
    ubicacion: fila.location || "",
    fecha: fechaParaInput(fila.date),
    hora: horaParaInput(fila.date),
    duracion: String(fila.durationMin || 90),
    capacidad: String(fila.capacity || 1),
    descripcion: fila.description || "",
  });
  const [error, setError] = useState("");
  const [guardando, setGuardando] = useState(false);

  const areasDisponibles = [...new Set([...areas, datos.area].filter(Boolean))];

  function cambiarCampo(nombre, valor) {
    setDatos({ ...datos, [nombre]: valor });
    setError("");
  }

  function cambiar(evento) {
    cambiarCampo(evento.target.name, evento.target.value);
  }

  async function enviar(evento) {
    evento.preventDefault();
    setError("");

    if (
      !datos.titulo.trim() ||
      !datos.asignatura.trim() ||
      !datos.tutorId ||
      !datos.ubicacion.trim() ||
      !datos.fecha ||
      !datos.hora
    ) {
      setError(
        "Completa el tema, la asignatura, el tutor, el espacio, la fecha y la hora."
      );
      return;
    }

    const inicio = new Date(`${datos.fecha}T${datos.hora}:00-05:00`);
    if (isNaN(inicio.getTime())) {
      setError("La fecha y la hora no son válidas.");
      return;
    }

    const capacidad = Number(datos.capacidad);
    if (!capacidad || capacidad < 1 || capacidad > 200) {
      setError("El cupo debe ser un número entero entre 1 y 200.");
      return;
    }

    setGuardando(true);
    try {
      await alGuardar({
        title: datos.titulo.trim(),
        subject: datos.asignatura.trim(),
        area: datos.area,
        tutorId: datos.tutorId,
        modality: datos.modalidad,
        location: datos.ubicacion.trim(),
        date: inicio.toISOString(),
        durationMin: Number(datos.duracion) || 90,
        capacity: capacidad,
        description: datos.descripcion.trim(),
      });
    } finally {
      setGuardando(false);
    }
  }

  return (
    <Modal abierto={true} alCerrar={alCerrar} etiqueta="Editar sesión">
      <div className="modal-card modal-wide">
        <BotonCerrar alCerrar={alCerrar} />
        <h2 className="modal-title">Editar sesión</h2>
        <p className="modal-desc">
          Actualiza los datos de la sesión. El cambio se refleja en la tabla del panel como
          demostración.
        </p>

        <div className="modal-body">
          <form className="form-stack admin-session-form" onSubmit={enviar} noValidate>
            <div className="form-grid">
              <div className="field field-wide">
                <label htmlFor="edit-title">Tema de la sesión</label>
                <input
                  id="edit-title"
                  name="titulo"
                  type="text"
                  value={datos.titulo}
                  onChange={cambiar}
                  required
                />
              </div>

              <div className="field">
                <label htmlFor="edit-subject">Asignatura</label>
                <input
                  id="edit-subject"
                  name="asignatura"
                  type="text"
                  value={datos.asignatura}
                  onChange={cambiar}
                  required
                />
              </div>

              <div className="field">
                <label htmlFor="edit-area">Área</label>
                <ListaDesplegable
                  id="edit-area"
                  etiqueta="Área"
                  valor={datos.area}
                  alCambiar={(valor) => cambiarCampo("area", valor)}
                  opciones={areasDisponibles.map((area) => ({ valor: area, texto: area }))}
                />
              </div>

              <div className="field">
                <label htmlFor="edit-tutor">Tutor</label>
                <ListaDesplegable
                  id="edit-tutor"
                  etiqueta="Tutor"
                  valor={datos.tutorId}
                  alCambiar={(valor) => cambiarCampo("tutorId", valor)}
                  opciones={[
                    { valor: "", texto: "Selecciona un tutor" },
                    ...tutores.map((tutor) => ({
                      valor: tutor.id,
                      texto: `${tutor.name} · ${tutor.career}`,
                    })),
                  ]}
                />
              </div>

              <div className="field">
                <label htmlFor="edit-modality">Modalidad</label>
                <ListaDesplegable
                  id="edit-modality"
                  etiqueta="Modalidad"
                  valor={datos.modalidad}
                  alCambiar={(valor) => cambiarCampo("modalidad", valor)}
                  opciones={[
                    { valor: "presencial", texto: "Presencial" },
                    { valor: "virtual", texto: "Virtual" },
                  ]}
                />
              </div>

              <div className="field field-wide">
                <label htmlFor="edit-location">Salón o enlace</label>
                <input
                  id="edit-location"
                  name="ubicacion"
                  type="text"
                  value={datos.ubicacion}
                  onChange={cambiar}
                  required
                />
              </div>

              <div className="field">
                <label htmlFor="edit-date">Fecha</label>
                <input
                  id="edit-date"
                  name="fecha"
                  type="date"
                  value={datos.fecha}
                  onChange={cambiar}
                  required
                />
              </div>

              <div className="field">
                <label htmlFor="edit-time">Hora de inicio</label>
                <input
                  id="edit-time"
                  name="hora"
                  type="time"
                  value={datos.hora}
                  onChange={cambiar}
                  required
                />
              </div>

              <div className="field">
                <label htmlFor="edit-duration">Duración</label>
                <ListaDesplegable
                  id="edit-duration"
                  etiqueta="Duración"
                  valor={datos.duracion}
                  alCambiar={(valor) => cambiarCampo("duracion", valor)}
                  opciones={DURACIONES}
                />
              </div>

              <div className="field">
                <label htmlFor="edit-capacity">Cupo máximo</label>
                <input
                  id="edit-capacity"
                  name="capacidad"
                  type="number"
                  min="1"
                  max="200"
                  value={datos.capacidad}
                  onChange={cambiar}
                  required
                />
              </div>

              <div className="field field-wide">
                <label htmlFor="edit-description">Descripción</label>
                <textarea
                  id="edit-description"
                  name="descripcion"
                  rows="3"
                  value={datos.descripcion}
                  onChange={cambiar}
                />
              </div>
            </div>

            {error && (
              <p className="field-error" role="alert">
                {error}
              </p>
            )}

            <button
              className="btn btn-primary btn-block"
              type="submit"
              disabled={guardando}
            >
              {guardando ? "Guardando…" : "Guardar cambios"}
            </button>
          </form>
        </div>
      </div>
    </Modal>
  );
}

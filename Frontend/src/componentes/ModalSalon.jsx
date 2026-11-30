import { useEffect, useState } from "react";
import BotonCerrar from "./BotonCerrar";
import Modal from "./Modal";

const ESTADO_INICIAL = {
  nombre: "",
  capacidad: "",
};

export default function ModalSalon({ abierto, alCerrar, alGuardar }) {
  const [datos, setDatos] = useState(ESTADO_INICIAL);
  const [error, setError] = useState("");
  const [guardando, setGuardando] = useState(false);

  useEffect(() => {
    if (!abierto) return;
    setDatos(ESTADO_INICIAL);
    setError("");
    setGuardando(false);
  }, [abierto]);

  function cambiar(evento) {
    const { name, value } = evento.target;
    setDatos({ ...datos, [name]: value });
    setError("");
  }

  async function enviar(evento) {
    evento.preventDefault();
    setError("");

    const nombre = datos.nombre.trim();
    const capacidad = Number(datos.capacidad);

    if (!nombre) {
      setError("Escribe el nombre del salón.");
      return;
    }

    if (!Number.isInteger(capacidad) || capacidad < 1 || capacidad > 500) {
      setError("La capacidad debe ser un número entero entre 1 y 500.");
      return;
    }

    setGuardando(true);
    try {
      await alGuardar({ name: nombre, capacity: capacidad });
    } catch (err) {
      setError(err.message || "No se pudo guardar el salón.");
    } finally {
      setGuardando(false);
    }
  }

  return (
    <Modal abierto={abierto} alCerrar={alCerrar} etiqueta="Nuevo salón">
      <div className="modal-card">
        <BotonCerrar alCerrar={alCerrar} />
        <h2 className="modal-title">Nuevo salón</h2>
        <p className="modal-desc">
          Agrega un espacio disponible para las sesiones presenciales.
        </p>

        <div className="modal-body">
          <form className="form-stack" onSubmit={enviar} noValidate>
            <div className="field">
              <label htmlFor="salon-nombre">Nombre del salón</label>
              <input
                id="salon-nombre"
                name="nombre"
                type="text"
                placeholder="Ej. Edificio 404 · Salón 201"
                value={datos.nombre}
                onChange={cambiar}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="salon-capacidad">Capacidad</label>
              <input
                id="salon-capacidad"
                name="capacidad"
                type="number"
                min="1"
                max="500"
                placeholder="Ej. 20"
                value={datos.capacidad}
                onChange={cambiar}
                required
              />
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
              {guardando ? "Guardando…" : "Guardar salón"}
            </button>
          </form>
        </div>
      </div>
    </Modal>
  );
}

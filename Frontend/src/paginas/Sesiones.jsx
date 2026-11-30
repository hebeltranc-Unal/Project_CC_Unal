import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import TarjetaSesion from "../componentes/TarjetaSesion";
import { api } from "../servicios/api";
import { formatearDia } from "../utilidades/fechas";

export default function Sesiones() {
  const [busqueda, setBusqueda] = useState("");
  const [area, setArea] = useState("");
  const [modalidad, setModalidad] = useState("");
  const [franja, setFranja] = useState("");
  const [tutorId, setTutorId] = useState("");
  const [orden, setOrden] = useState("date");
  const [sesiones, setSesiones] = useState([]);
  const [tutores, setTutores] = useState([]);
  const [areasDisponibles, setAreasDisponibles] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([api.get("/usuarios?rol=tutor"), api.get("/areas")])
      .then(([listaTutores, listaAreas]) => {
        setTutores(listaTutores);
        setAreasDisponibles(listaAreas.map((item) => item.name));
      })
      .catch((err) => setError(err.message));
  }, []);

  useEffect(() => {
    let activo = true;

    // Espera un momento antes de consultar para no pedir en cada tecla.
    const temporizador = setTimeout(() => {
      setCargando(true);
      setError("");

      const parametros = new URLSearchParams({
        kind: "sesion",
        orden,
      });
      if (area) parametros.set("area", area);
      if (modalidad) parametros.set("modalidad", modalidad);
      if (franja) parametros.set("franja", franja);
      if (tutorId) parametros.set("tutor_id", tutorId);
      if (busqueda.trim()) parametros.set("busqueda", busqueda.trim());

      api
        .get(`/sesiones?${parametros.toString()}`)
        .then((datos) => {
          if (activo) setSesiones(datos);
        })
        .catch((err) => {
          if (activo) setError(err.message);
        })
        .finally(() => {
          if (activo) setCargando(false);
        });
    }, 250);

    return () => {
      activo = false;
      clearTimeout(temporizador);
    };
  }, [area, modalidad, franja, tutorId, busqueda, orden]);

  const grupos = [];
  sesiones.forEach((sesion) => {
    const titulo = formatearDia(sesion.date);
    const ultimoGrupo = grupos[grupos.length - 1];

    if (ultimoGrupo && ultimoGrupo.titulo === titulo) {
      ultimoGrupo.sesiones.push(sesion);
    } else {
      grupos.push({ titulo, sesiones: [sesion] });
    }
  });

  return (
    <div className="page-soft">
      <div className="container page-pad">
        <p className="eyebrow">Agenda</p>
        <h1 className="page-title">Próximas sesiones</h1>

        <div className="filter-bar">
          <label className="search-field">
            <span className="sr-only">Buscar asignatura o tema</span>
            <Search className="icon" aria-hidden="true" />
            <input
              type="search"
              placeholder="Buscar asignatura o tema…"
              value={busqueda}
              onChange={(evento) => setBusqueda(evento.target.value)}
            />
          </label>

          <div className="chips" role="group" aria-label="Área">
            <button
              className="chip"
              type="button"
              aria-pressed={area === ""}
              onClick={() => setArea("")}
            >
              Todas
            </button>
            {areasDisponibles.map((nombreArea) => (
              <button
                className="chip"
                type="button"
                key={nombreArea}
                aria-pressed={area === nombreArea}
                onClick={() => setArea(nombreArea)}
              >
                {nombreArea}
              </button>
            ))}
          </div>

          <div className="chips" role="group" aria-label="Modalidad">
            <button
              className="chip"
              type="button"
              aria-pressed={modalidad === "presencial"}
              onClick={() =>
                setModalidad(modalidad === "presencial" ? "" : "presencial")
              }
            >
              Presencial
            </button>
            <button
              className="chip"
              type="button"
              aria-pressed={modalidad === "virtual"}
              onClick={() => setModalidad(modalidad === "virtual" ? "" : "virtual")}
            >
              Virtual
            </button>
          </div>

          <div className="chips" role="group" aria-label="Franja horaria">
            <button
              className="chip"
              type="button"
              aria-pressed={franja === ""}
              onClick={() => setFranja("")}
            >
              Cualquier hora
            </button>
            <button
              className="chip"
              type="button"
              aria-pressed={franja === "morning"}
              onClick={() => setFranja("morning")}
            >
              Mañana
            </button>
            <button
              className="chip"
              type="button"
              aria-pressed={franja === "afternoon"}
              onClick={() => setFranja("afternoon")}
            >
              Tarde
            </button>
            <button
              className="chip"
              type="button"
              aria-pressed={franja === "evening"}
              onClick={() => setFranja("evening")}
            >
              Noche
            </button>
          </div>

          <label className="filter-select">
            <span className="sr-only">Filtrar por tutor</span>
            <select value={tutorId} onChange={(evento) => setTutorId(evento.target.value)}>
              <option value="">Todos los tutores</option>
              {tutores.map((tutor) => (
                <option value={tutor.id} key={tutor.id}>
                  {tutor.name}
                </option>
              ))}
            </select>
          </label>

          <label className="filter-select">
            <span className="sr-only">Ordenar la oferta</span>
            <select value={orden} onChange={(evento) => setOrden(evento.target.value)}>
              <option value="date">Ordenar: día y hora</option>
              <option value="seats">Ordenar: cupos disponibles</option>
            </select>
          </label>
        </div>

        {cargando && <p className="estado-pagina">Cargando sesiones…</p>}
        {error && <p className="field-error">{error}</p>}

        {!cargando && !error && sesiones.length === 0 && (
          <p className="empty-state">No hay sesiones con esos filtros.</p>
        )}

        {!cargando && !error && sesiones.length > 0 && orden === "seats" && (
          <div className="session-groups">
            <section className="session-group">
              <h2 className="session-group-title">Todas las sesiones</h2>
              <div className="session-group-grid">
                {sesiones.map((sesion) => (
                  <TarjetaSesion sesion={sesion} key={sesion.id} />
                ))}
              </div>
            </section>
          </div>
        )}

        {!cargando && !error && sesiones.length > 0 && orden !== "seats" && (
          <div className="session-groups">
            {grupos.map((grupo) => (
              <section className="session-group" key={grupo.titulo}>
                <h2 className="session-group-title">{grupo.titulo}</h2>
                <div className="session-group-grid">
                  {grupo.sesiones.map((sesion) => (
                    <TarjetaSesion sesion={sesion} key={sesion.id} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

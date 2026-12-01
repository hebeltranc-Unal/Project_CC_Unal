import { useState } from "react";
import { CalendarDays, ChevronLeft, ChevronRight, MapPin, Monitor } from "lucide-react";
import { Link } from "react-router-dom";
import { claseDeArea } from "../utilidades/estilos";
import {
  fechaHoyBogota,
  fechaParaInput,
  formatearDia,
  formatearHora,
  inicioDeSemana,
  minutosDelDia,
  nombreDiaCorto,
  sumarDias,
} from "../utilidades/fechas";

const HORA_INICIO = 7;
const HORA_FIN = 21;
const ALTO_HORA = 3.5;
const AREAS = ["Matemáticas", "Ciencias", "Ingeniería", "Humanidades"];
const horas = Array.from({ length: HORA_FIN - HORA_INICIO }, (_, indice) => `${HORA_INICIO + indice}:00`);

function posicion(minutos) {
  const desde = Math.min(Math.max(minutos - HORA_INICIO * 60, 0), (HORA_FIN - HORA_INICIO) * 60);
  return (desde / 60) * ALTO_HORA;
}

function horaFin(sesion) {
  return formatearHora(new Date(new Date(sesion.date).getTime() + sesion.durationMin * 60000));
}

function iniciales(nombre) {
  return nombre
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((parte) => parte.charAt(0).toUpperCase())
    .join("");
}

function DetalleHorario({ sesion, tutor }) {
  if (!sesion) {
    return (
      <div className="schedule-detail schedule-detail-empty">
        <CalendarDays className="icon" aria-hidden="true" />
        <p>No hay sesiones programadas esta semana.</p>
        <Link to="/sesiones">Ver todas las sesiones</Link>
      </div>
    );
  }

  const libres = sesion.capacity - sesion.booked;
  const pocos = libres > 0 && libres <= 3;
  const estado = libres === 0 ? "Sin cupos disponibles" : pocos ? `Últimos ${libres} cupos` : `${libres} cupos libres`;

  return (
    <div className={`schedule-detail ${claseDeArea(sesion.area)}`}>
      <div className="schedule-detail-head">
        <span>{sesion.area}</span>
        <span>{sesion.modality === "virtual" ? "Virtual" : "Presencial"}</span>
      </div>
      <div className="schedule-detail-body" key={sesion.id}>
        <p className="schedule-detail-subject">{sesion.subject}</p>
        <h3>{sesion.title}</h3>
        <p className="schedule-detail-meta">
          <CalendarDays className="icon" aria-hidden="true" />
          {formatearDia(sesion.date)} · {formatearHora(sesion.date)} – {horaFin(sesion)}
        </p>
        <p className="schedule-detail-meta">
          {sesion.modality === "virtual" ? (
            <Monitor className="icon" aria-hidden="true" />
          ) : (
            <MapPin className="icon" aria-hidden="true" />
          )}
          {sesion.location}
        </p>
        {sesion.description && <p className="schedule-detail-text">{sesion.description}</p>}

        <div className="schedule-tutor">
          <span aria-hidden="true">{iniciales(sesion.tutorName || "Tutor GEA")}</span>
          <div>
            <strong>{sesion.tutorName || "Tutor GEA"}</strong>
            <small>Par tutor{tutor?.career ? ` · ${tutor.career}` : ""}</small>
          </div>
        </div>

        <div className="schedule-seats">
          <p>
            <strong className={libres === 0 ? "" : pocos ? "agenda-warning" : "schedule-seats-ok"}>{estado}</strong>
            <span>
              {sesion.booked} de {sesion.capacity} inscritos
            </span>
          </p>
          <span className={pocos ? "meter meter-warning" : "meter"}>
            <span style={{ width: `${(sesion.booked / sesion.capacity) * 100}%` }}></span>
          </span>
        </div>

        <Link className="btn btn-primary btn-block" to={`/sesiones/${sesion.id}`}>
          {libres === 0 ? "Ver sesión" : "Reservar cupo"}
        </Link>
      </div>
    </div>
  );
}

export default function HorarioSemanal({ sesiones, tutores, cargando }) {
  const [semana, setSemana] = useState(0);
  const [area, setArea] = useState("");
  const [seleccionadaId, setSeleccionadaId] = useState(null);

  const hoy = fechaHoyBogota();
  const lunes = sumarDias(inicioDeSemana(hoy), semana * 7);
  const dias = Array.from({ length: 7 }, (_, indice) => sumarDias(lunes, indice));
  const sesionesSemana = sesiones.filter((sesion) => dias.includes(fechaParaInput(sesion.date)));
  const seleccionada =
    sesionesSemana.find((sesion) => sesion.id === seleccionadaId) ||
    sesionesSemana.find((sesion) => new Date(sesion.date) > new Date()) ||
    sesionesSemana[0];
  const tutor = tutores.find((item) => item.id === seleccionada?.tutorId);
  const ahora = minutosDelDia(new Date());
  const mostrarAhora = ahora >= HORA_INICIO * 60 && ahora < HORA_FIN * 60;

  function cambiarSemana(cantidad) {
    setSemana(cantidad === 0 ? 0 : semana + cantidad);
    setSeleccionadaId(null);
  }

  return (
    <>
      <div className="schedule-toolbar">
        <div className="schedule-filters" role="group" aria-label="Filtrar por área">
          <button className="schedule-chip" type="button" aria-pressed={area === ""} onClick={() => setArea("")}>
            Todas <span>{sesionesSemana.length}</span>
          </button>
          {AREAS.map((nombre) => (
            <button
              className={`schedule-chip ${claseDeArea(nombre)}`}
              type="button"
              key={nombre}
              aria-pressed={area === nombre}
              onClick={() => setArea(area === nombre ? "" : nombre)}
            >
              <span className="schedule-chip-swatch" aria-hidden="true"></span>
              {nombre}{" "}
              <span>{sesionesSemana.filter((sesion) => sesion.area === nombre).length}</span>
            </button>
          ))}
        </div>

        <div className="schedule-nav" role="group" aria-label="Cambiar semana">
          <button type="button" aria-label="Semana anterior" onClick={() => cambiarSemana(-1)}>
            <ChevronLeft className="icon" aria-hidden="true" />
          </button>
          <button type="button" onClick={() => cambiarSemana(0)} disabled={semana === 0}>
            Esta semana
          </button>
          <button type="button" aria-label="Semana siguiente" onClick={() => cambiarSemana(1)}>
            <ChevronRight className="icon" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="schedule-layout">
        <div className="schedule-scroll">
          <div className="schedule-grid" aria-busy={cargando}>
            <div className="schedule-head">
              <span></span>
              {dias.map((dia) => (
                <span className={dia === hoy ? "schedule-day is-today" : "schedule-day"} key={dia}>
                  <small>{nombreDiaCorto(dia)}</small>
                  <strong>{Number(dia.slice(8))}</strong>
                </span>
              ))}
            </div>

            <div className="schedule-body" style={{ height: `${(HORA_FIN - HORA_INICIO) * ALTO_HORA}rem` }}>
              <div className="schedule-hours">
                {horas.map((hora) => (
                  <span key={hora}>{hora}</span>
                ))}
              </div>

              {dias.map((dia, indiceDia) => (
                <div className={dia === hoy ? "schedule-column is-today" : "schedule-column"} key={dia}>
                  {dia === hoy && mostrarAhora && (
                    <span className="schedule-now" style={{ top: `${posicion(ahora)}rem` }}>
                      <span className="now-dot"></span>
                    </span>
                  )}

                  {cargando && indiceDia % 2 === 0 && (
                    <span className="skeleton schedule-placeholder" style={{ top: `${2 + indiceDia}rem` }}></span>
                  )}

                  {sesionesSemana
                    .filter((sesion) => fechaParaInput(sesion.date) === dia)
                    .map((sesion, indice) => {
                      const inicio = minutosDelDia(sesion.date);
                      const libres = sesion.capacity - sesion.booked;
                      const clases = ["schedule-event", claseDeArea(sesion.area)];
                      if (libres === 0) clases.push("is-full");
                      if (area && sesion.area !== area) clases.push("is-dimmed");

                      return (
                        <button
                          className={clases.join(" ")}
                          type="button"
                          key={sesion.id}
                          aria-pressed={seleccionada?.id === sesion.id}
                          onClick={() => setSeleccionadaId(sesion.id)}
                          style={{
                            top: `${posicion(inicio)}rem`,
                            height: `${posicion(inicio + sesion.durationMin) - posicion(inicio)}rem`,
                            animationDelay: `${indiceDia * 60 + indice * 40}ms`,
                          }}
                        >
                          <span className="schedule-event-time">
                            {formatearHora(sesion.date)}
                            <span>{libres > 0 ? `${libres} cupos` : "Llena"}</span>
                          </span>
                          <span className="schedule-event-title">{sesion.title}</span>
                          {sesion.durationMin >= 90 && (
                            <span className="schedule-event-place">{sesion.location}</span>
                          )}
                        </button>
                      );
                    })}
                </div>
              ))}
            </div>
          </div>
        </div>

        {cargando ? (
          <div className="schedule-detail">
            <span className="skeleton" style={{ height: "2.5rem" }}></span>
            <div className="schedule-detail-body">
              <span className="skeleton" style={{ width: "70%", height: "1.75rem" }}></span>
              <span className="skeleton" style={{ height: "6rem" }}></span>
              <span className="skeleton" style={{ height: "2.75rem" }}></span>
            </div>
          </div>
        ) : (
          <DetalleHorario sesion={seleccionada} tutor={tutor} />
        )}
      </div>
    </>
  );
}

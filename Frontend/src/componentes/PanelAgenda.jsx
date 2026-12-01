import { Link } from "react-router-dom";
import {
  fechaHoyBogota,
  fechaParaInput,
  formatearDia,
  formatearDiaCorto,
  formatearHora,
  formatearMesCorto,
  nombreDiaCorto,
} from "../utilidades/fechas";

function horaFin(sesion) {
  return new Date(new Date(sesion.date).getTime() + sesion.durationMin * 60000);
}

function tiempoRestante(fecha) {
  const minutos = Math.round((new Date(fecha) - new Date()) / 60000);
  if (minutos <= 0) return "En curso";
  if (minutos < 60) return `Faltan ${minutos} min`;
  const horas = Math.floor(minutos / 60);
  if (horas < 24) return `Faltan ${horas} h`;
  return `Faltan ${Math.floor(horas / 24)} d ${horas % 24} h`;
}

function ProximaSesion({ usuario, reservas }) {
  if (!usuario) {
    return (
      <>
        <p className="agenda-label">Tus sesiones</p>
        <p className="agenda-empty">
          Ingresa con tu correo @unal.edu.co para ver tus reservas y recordatorios.
        </p>
        <div className="agenda-links">
          <Link to="/login">Ingresar</Link>
          <Link to="/registro">Crear cuenta</Link>
        </div>
      </>
    );
  }

  if (usuario.role !== "estudiante") {
    const ruta = usuario.role === "tutor" ? "/tutor" : "/admin";
    return (
      <>
        <p className="agenda-label">Hola, {usuario.name.split(" ")[0]}</p>
        <p className="agenda-empty">Gestiona tus sesiones e inscritos desde tu panel.</p>
        <div className="agenda-links">
          <Link to={ruta}>Ir al panel</Link>
        </div>
      </>
    );
  }

  const proxima = reservas
    .filter((sesion) => horaFin(sesion) > new Date())
    .sort((a, b) => new Date(a.date) - new Date(b.date))[0];

  if (!proxima) {
    return (
      <>
        <p className="agenda-label">Tu próxima sesión</p>
        <p className="agenda-empty">Aún no tienes reservas. Elige una sesión en el horario.</p>
        <div className="agenda-links">
          <Link to="/sesiones">Explorar sesiones</Link>
        </div>
      </>
    );
  }

  return (
    <>
      <div className="agenda-label">
        <span>Tu próxima sesión</span>
        <span className="agenda-countdown">{tiempoRestante(proxima.date)}</span>
      </div>
      <div className="agenda-next">
        <span className="agenda-date" aria-hidden="true">
          <small>{nombreDiaCorto(fechaParaInput(proxima.date))}</small>
          <strong>{formatearDiaCorto(proxima.date)}</strong>
          <small>{formatearMesCorto(proxima.date)}</small>
        </span>
        <div>
          <h3>{proxima.title}</h3>
          <p>
            {formatearDia(proxima.date)} · {formatearHora(proxima.date)}
          </p>
          <p>
            {proxima.location} · {proxima.tutorName}
          </p>
        </div>
      </div>
      <div className="agenda-links">
        <Link to={`/sesiones/${proxima.id}`}>Ver detalle</Link>
        <Link to="/mis-reservas">Mis sesiones</Link>
      </div>
    </>
  );
}

export default function PanelAgenda({ sesiones, reservas, usuario, cargando }) {
  const hoy = fechaHoyBogota();
  const ahora = new Date();
  const sesionesHoy = sesiones.filter((sesion) => fechaParaInput(sesion.date) === hoy);
  const siguiente = sesiones.find((sesion) => new Date(sesion.date) > ahora);
  const llenandose = sesiones
    .filter((sesion) => new Date(sesion.date) > ahora && sesion.booked < sesion.capacity)
    .sort((a, b) => b.booked / b.capacity - a.booked / a.capacity)
    .slice(0, 3);

  if (cargando) {
    return (
      <div className="agenda-panel" aria-busy="true">
        <div className="agenda-column agenda-column-dark">
          <span className="skeleton" style={{ width: "60%", height: "0.875rem" }}></span>
          <span className="skeleton" style={{ width: "90%", height: "4rem" }}></span>
        </div>
        <div className="agenda-column">
          <span className="skeleton" style={{ width: "50%", height: "0.875rem" }}></span>
          <span className="skeleton" style={{ width: "100%", height: "2.5rem" }}></span>
          <span className="skeleton" style={{ width: "100%", height: "2.5rem" }}></span>
        </div>
        <div className="agenda-column">
          <span className="skeleton" style={{ width: "50%", height: "0.875rem" }}></span>
          <span className="skeleton" style={{ width: "100%", height: "2.5rem" }}></span>
          <span className="skeleton" style={{ width: "100%", height: "2.5rem" }}></span>
        </div>
      </div>
    );
  }

  return (
    <div className="agenda-panel fade-up">
      <div className="agenda-column agenda-column-dark">
        <ProximaSesion usuario={usuario} reservas={reservas} />
      </div>

      <div className="agenda-column">
        <div className="agenda-label">
          <span>Hoy · {formatearDia(ahora)}</span>
          <span className="agenda-now">
            <span className="now-dot" aria-hidden="true"></span>
            Ahora {formatearHora(ahora)}
          </span>
        </div>
        {sesionesHoy.length === 0 && (
          <p className="agenda-empty">
            No hay sesiones hoy.
            {siguiente && (
              <>
                {" "}
                La próxima es <Link to={`/sesiones/${siguiente.id}`}>{siguiente.title}</Link>,{" "}
                {formatearDia(siguiente.date).toLowerCase()}.
              </>
            )}
          </p>
        )}
        {sesionesHoy.map((sesion) => {
          const termino = horaFin(sesion) <= ahora;
          const libres = sesion.capacity - sesion.booked;
          return (
            <Link
              className={termino ? "agenda-row agenda-row-past" : "agenda-row"}
              to={`/sesiones/${sesion.id}`}
              key={sesion.id}
            >
              <span className="agenda-time">{formatearHora(sesion.date)}</span>
              <span className="agenda-row-copy">
                <strong>{sesion.title}</strong>
                <small>{sesion.location}</small>
              </span>
              <span className="agenda-status">
                {termino ? "Terminó" : libres > 0 ? `${libres} cupos` : "Llena"}
              </span>
            </Link>
          );
        })}
      </div>

      <div className="agenda-column">
        <p className="agenda-label">Se están llenando</p>
        {llenandose.map((sesion) => {
          const libres = sesion.capacity - sesion.booked;
          return (
            <Link className="agenda-row agenda-row-stack" to={`/sesiones/${sesion.id}`} key={sesion.id}>
              <span className="agenda-row-head">
                <strong>{sesion.title}</strong>
                <span className="agenda-warning">
                  {libres === 1 ? "Queda 1 cupo" : `Quedan ${libres} cupos`}
                </span>
              </span>
              <small>
                {formatearDia(sesion.date)} · {formatearHora(sesion.date)}
              </small>
              <span className="meter">
                <span style={{ width: `${(sesion.booked / sesion.capacity) * 100}%` }}></span>
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

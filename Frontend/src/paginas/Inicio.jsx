import { useEffect, useState } from "react";
import { ArrowRight, ChevronRight, Search } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import HorarioSemanal from "../componentes/HorarioSemanal";
import {
  IconoMisSesiones,
  IconoRecursos,
  IconoReservar,
  IconoTutor,
} from "../componentes/IconosAcceso";
import PanelAgenda from "../componentes/PanelAgenda";
import { useAuth } from "../contextos/AuthContext";
import { api } from "../servicios/api";
import { claseDeArea } from "../utilidades/estilos";
import { formatearFechaHora } from "../utilidades/fechas";

const accesos = [
  {
    titulo: "Reservar una sesión",
    texto: "Busca por asignatura o día",
    ruta: "/sesiones",
    icono: <IconoReservar />,
  },
  {
    titulo: "Mis sesiones",
    texto: "Tus reservas y cancelaciones",
    ruta: "/mis-reservas",
    icono: <IconoMisSesiones />,
  },
  {
    titulo: "Ser par tutor",
    texto: "Escuela de Pares Tutores",
    ruta: "/recursos",
    icono: <IconoTutor />,
  },
  {
    titulo: "Recursos de estudio",
    texto: "Guías y material de apoyo",
    ruta: "/recursos",
    icono: <IconoRecursos />,
  },
];

const pasos = [
  { titulo: "Busca", texto: "Filtra el horario por área, día o asignatura." },
  { titulo: "Revisa", texto: "Mira el tutor, el salón o enlace y los cupos libres." },
  { titulo: "Reserva", texto: "Confirma tu cupo con tu correo @unal.edu.co." },
  { titulo: "Asiste", texto: "Llega con tus dudas y ejercicios listos." },
];

const noticias = [
  {
    imagen: "/img/hero-2.jpg",
    categoria: "Convocatoria",
    titulo: "Escuela de Pares Tutores",
    texto: "Fórmate como tutor y acompaña a otros estudiantes en su proceso de aprendizaje.",
  },
  {
    imagen: "/img/expresa.jpg",
    categoria: "Concurso",
    titulo: "Exprésa3",
    texto: "Comunicación oral, escrita y gráfica: muestra tu voz y gana reconocimiento.",
  },
  {
    imagen: "/img/hero-3.jpg",
    categoria: "Recursos",
    titulo: "Guías para estudiar mejor",
    texto: "Método Feynman, bitácora de aprendizaje y técnicas de repaso.",
  },
];

export default function Inicio() {
  const { usuario, cargando: cargandoUsuario } = useAuth();
  const navegar = useNavigate();
  const [busqueda, setBusqueda] = useState("");
  const [sesiones, setSesiones] = useState([]);
  const [tutores, setTutores] = useState([]);
  const [reservas, setReservas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([api.get("/sesiones?kind=sesion"), api.get("/usuarios?rol=tutor")])
      .then(([listaSesiones, listaTutores]) => {
        setSesiones(listaSesiones);
        setTutores(listaTutores);
      })
      .catch((err) => setError(err.message))
      .finally(() => setCargando(false));
  }, []);

  useEffect(() => {
    if (usuario?.role !== "estudiante") {
      setReservas([]);
      return;
    }
    api
      .get(`/estudiantes/${usuario.id}/inscripciones`)
      .then((datos) => setReservas(datos))
      .catch(() => setReservas([]));
  }, [usuario]);

  function buscar(evento) {
    evento.preventDefault();
    const texto = busqueda.trim();
    navegar(texto ? `/sesiones?busqueda=${encodeURIComponent(texto)}` : "/sesiones");
  }

  const ahora = new Date();
  const areas = ["Matemáticas", "Ciencias", "Ingeniería", "Humanidades"].map((nombre) => {
    const delArea = sesiones.filter((sesion) => sesion.area === nombre);
    return {
      nombre,
      cantidad: delArea.length,
      asignaturas: [...new Set(delArea.map((sesion) => sesion.subject))],
      proxima: delArea.find((sesion) => new Date(sesion.date) > ahora),
    };
  });

  return (
    <>
      <section className="hero">
        <img src="/img/hero-1.jpg" alt="" width="1920" height="1088" fetchPriority="high" />
        <div className="container hero-inner">
          <div className="hero-panel">
            <p className="hero-eyebrow">Acompañamiento académico entre pares</p>
            <h1 className="hero-title">Tutorías para las asignaturas que más te exigen</h1>
            <p className="hero-sub">
              Sesiones gratuitas con estudiantes de la UNAL, en el campus y virtuales.
            </p>
            <form className="hero-search" role="search" onSubmit={buscar}>
              <label className="hero-search-field">
                <Search className="icon" aria-hidden="true" />
                <span className="sr-only">Buscar asignatura</span>
                <input
                  type="search"
                  placeholder="¿Qué asignatura necesitas?"
                  value={busqueda}
                  onChange={(evento) => setBusqueda(evento.target.value)}
                />
              </label>
              <button className="btn btn-primary" type="submit">
                Buscar
              </button>
            </form>
          </div>
        </div>
      </section>

      <section className="container agenda-section">
        <PanelAgenda
          sesiones={sesiones}
          reservas={reservas}
          usuario={usuario}
          cargando={cargando || cargandoUsuario}
        />
      </section>

      <section className="container">
        <div className="access-grid">
          {accesos.map((acceso, indice) => (
            <Link
              className="access-card fade-up"
              to={acceso.ruta}
              key={acceso.titulo}
              style={{ animationDelay: `${200 + indice * 60}ms` }}
            >
              <span className="access-icon">{acceso.icono}</span>
              <span className="access-copy">
                <strong>{acceso.titulo}</strong>
                <small>{acceso.texto}</small>
              </span>
              <ChevronRight className="icon access-arrow" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>

      <section className="container home-section" aria-labelledby="horario-titulo">
        <div className="home-heading">
          <div>
            <p className="home-eyebrow">Semana en curso</p>
            <h2 id="horario-titulo">Horario de tutorías</h2>
          </div>
          <Link className="home-link" to="/sesiones">
            Ver todas las sesiones <ArrowRight className="icon" aria-hidden="true" />
          </Link>
        </div>
        {error && <p className="field-error">{error}</p>}
        <HorarioSemanal sesiones={sesiones} tutores={tutores} cargando={cargando} />
      </section>

      <section className="home-band">
        <div className="container">
          <h2 className="home-band-title">Áreas de apoyo</h2>
          <div className="area-grid">
            {areas.map((area) => (
              <article className={`area-card ${claseDeArea(area.nombre)}`} key={area.nombre}>
                <div className="area-card-head">
                  <h3>{area.nombre}</h3>
                  <span>{area.cantidad} sesiones</span>
                </div>
                <div className="area-subjects">
                  {area.asignaturas.map((asignatura) => (
                    <span key={asignatura}>{asignatura}</span>
                  ))}
                </div>
                <p className="area-next">
                  {area.proxima ? (
                    <>
                      Próxima:{" "}
                      <Link to={`/sesiones/${area.proxima.id}`}>
                        {formatearFechaHora(area.proxima.date)} · {area.proxima.title}
                      </Link>
                    </>
                  ) : (
                    "Sin sesiones próximas"
                  )}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container home-section">
        <h2 className="home-band-title">Cómo reservar</h2>
        <ol className="steps-line">
          {pasos.map((paso, indice) => (
            <li key={paso.titulo}>
              <span className="steps-number">{indice + 1}</span>
              <h3>{paso.titulo}</h3>
              <p>{paso.texto}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="container home-section">
        <div className="home-heading">
          <h2 className="home-band-title">Convocatorias y noticias</h2>
          <Link className="home-link" to="/recursos">
            Ver recursos <ArrowRight className="icon" aria-hidden="true" />
          </Link>
        </div>
        <div className="news-grid">
          {noticias.map((noticia) => (
            <Link className="news-card" to="/recursos" key={noticia.titulo}>
              <span className="news-image">
                <img src={noticia.imagen} alt="" loading="lazy" width="1280" height="960" />
              </span>
              <span className="news-category">{noticia.categoria}</span>
              <span className="news-copy">
                <strong>{noticia.titulo}</strong>
                <span>{noticia.texto}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}

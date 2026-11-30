import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../contextos/AuthContext";
import { api } from "../servicios/api";

const ESTADO_INICIAL = {
  nombre: "",
  correo: "",
  programa: "",
  password: "",
  confirmar: "",
};

export default function Registro() {
  const { usuario, iniciarSesion } = useAuth();
  const navegar = useNavigate();
  const [formulario, setFormulario] = useState(ESTADO_INICIAL);
  const [error, setError] = useState("");
  const [enviando, setEnviando] = useState(false);

  if (usuario) {
    return <Navigate to="/mis-reservas" replace />;
  }

  function cambiar(evento) {
    const { name, value } = evento.target;
    setFormulario({ ...formulario, [name]: value });
    setError("");
  }

  async function enviar(evento) {
    evento.preventDefault();
    setError("");

    if (formulario.password !== formulario.confirmar) {
      setError("Las contraseñas no coinciden");
      return;
    }

    setEnviando(true);
    const correo = formulario.correo.trim().toLowerCase();

    try {
      await api.post("/auth/register", {
        name: formulario.nombre.trim(),
        email: correo,
        password: formulario.password,
        program: formulario.programa.trim(),
      });
      await iniciarSesion(correo, formulario.password);
      navegar("/mis-reservas", { replace: true });
    } catch (err) {
      setError(err.message || "No se pudo crear la cuenta");
    } finally {
      setEnviando(false);
    }
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <p className="eyebrow">GEA</p>
        <h1 className="page-title">Crear cuenta</h1>
        <p className="page-lead">
          Regístrate como estudiante con tu correo institucional para inscribirte
          a las sesiones.
        </p>

        <form className="form-stack login-form" onSubmit={enviar}>
          <div className="field">
            <label htmlFor="registro-nombre">Nombre completo</label>
            <input
              id="registro-nombre"
              name="nombre"
              type="text"
              autoComplete="name"
              placeholder="Tu nombre"
              value={formulario.nombre}
              onChange={cambiar}
              required
            />
          </div>

          <div className="field">
            <label htmlFor="registro-email">Correo institucional</label>
            <input
              id="registro-email"
              name="correo"
              type="email"
              autoComplete="email"
              placeholder="usuario@unal.edu.co"
              value={formulario.correo}
              onChange={cambiar}
              required
            />
            <small className="field-hint">Solo correos @unal.edu.co</small>
          </div>

          <div className="field">
            <label htmlFor="registro-programa">Programa académico (opcional)</label>
            <input
              id="registro-programa"
              name="programa"
              type="text"
              placeholder="Ej. Ingeniería de Sistemas"
              value={formulario.programa}
              onChange={cambiar}
            />
          </div>

          <div className="field">
            <label htmlFor="registro-password">Contraseña</label>
            <input
              id="registro-password"
              name="password"
              type="password"
              autoComplete="new-password"
              minLength={8}
              value={formulario.password}
              onChange={cambiar}
              required
            />
            <small className="field-hint">Mínimo 8 caracteres</small>
          </div>

          <div className="field">
            <label htmlFor="registro-confirmar">Confirmar contraseña</label>
            <input
              id="registro-confirmar"
              name="confirmar"
              type="password"
              autoComplete="new-password"
              minLength={8}
              value={formulario.confirmar}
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
            className="btn btn-primary btn-block btn-pill"
            type="submit"
            disabled={enviando}
          >
            {enviando ? "Creando cuenta…" : "Crear cuenta"}
          </button>
        </form>

        <p className="login-note">
          ¿Ya tienes cuenta? <Link to="/login">Ingresar</Link>
        </p>
        <p className="login-note">
          <Link to="/">Volver al inicio</Link>
        </p>
      </div>
    </div>
  );
}

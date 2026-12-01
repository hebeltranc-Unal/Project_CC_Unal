import { useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";

export default function ListaDesplegable({ id, etiqueta, valor, opciones, alCambiar }) {
  const [abierta, setAbierta] = useState(false);
  const [haciaArriba, setHaciaArriba] = useState(false);
  const [activa, setActiva] = useState(0);
  const contenedor = useRef(null);
  const boton = useRef(null);
  const lista = useRef(null);
  const idLista = useId();
  const seleccionada = opciones.find((opcion) => opcion.valor === valor) || opciones[0];

  useEffect(() => {
    if (!abierta) return;

    function cerrarFuera(evento) {
      if (!contenedor.current.contains(evento.target)) setAbierta(false);
    }

    document.addEventListener("mousedown", cerrarFuera);
    return () => document.removeEventListener("mousedown", cerrarFuera);
  }, [abierta]);

  useEffect(() => {
    if (abierta) lista.current?.children[activa]?.scrollIntoView({ block: "nearest" });
  }, [abierta, activa]);

  function abrir() {
    const caja = boton.current.getBoundingClientRect();
    setHaciaArriba(window.innerHeight - caja.bottom < 300 && caja.top > window.innerHeight - caja.bottom);
    setActiva(Math.max(0, opciones.findIndex((opcion) => opcion.valor === valor)));
    setAbierta(true);
  }

  function elegir(opcion) {
    alCambiar(opcion.valor);
    setAbierta(false);
    boton.current.focus();
  }

  function manejarTecla(evento) {
    if (!abierta) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(evento.key)) {
        evento.preventDefault();
        abrir();
      }
      return;
    }

    if (evento.key === "ArrowDown") {
      evento.preventDefault();
      setActiva(Math.min(activa + 1, opciones.length - 1));
    } else if (evento.key === "ArrowUp") {
      evento.preventDefault();
      setActiva(Math.max(activa - 1, 0));
    } else if (evento.key === "Home") {
      evento.preventDefault();
      setActiva(0);
    } else if (evento.key === "End") {
      evento.preventDefault();
      setActiva(opciones.length - 1);
    } else if (evento.key === "Enter" || evento.key === " ") {
      evento.preventDefault();
      if (opciones[activa]) elegir(opciones[activa]);
    } else if (evento.key === "Escape") {
      evento.preventDefault();
      setAbierta(false);
    } else if (evento.key === "Tab") {
      setAbierta(false);
    }
  }

  return (
    <div className={haciaArriba ? "dropdown dropdown-up" : "dropdown"} ref={contenedor}>
      <button
        ref={boton}
        id={id}
        className="dropdown-button"
        type="button"
        role="combobox"
        aria-label={etiqueta}
        aria-haspopup="listbox"
        aria-expanded={abierta}
        aria-controls={idLista}
        aria-activedescendant={abierta ? `${idLista}-${activa}` : undefined}
        onClick={() => (abierta ? setAbierta(false) : abrir())}
        onKeyDown={manejarTecla}
      >
        <span>{seleccionada?.texto}</span>
        <ChevronDown className="icon" aria-hidden="true" />
      </button>

      {abierta && (
        <ul className="dropdown-list" role="listbox" id={idLista} aria-label={etiqueta} ref={lista}>
          {opciones.map((opcion, indice) => (
            <li
              key={opcion.valor}
              id={`${idLista}-${indice}`}
              role="option"
              aria-selected={opcion.valor === valor}
              className={indice === activa ? "is-active" : ""}
              onMouseMove={() => setActiva(indice)}
              onMouseDown={(evento) => evento.preventDefault()}
              onClick={() => elegir(opcion)}
            >
              <span>{opcion.texto}</span>
              {opcion.valor === valor && <Check className="icon" aria-hidden="true" />}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

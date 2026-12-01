function Icono({ children }) {
  return (
    <svg
      className="access-svg"
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export function IconoReservar() {
  return (
    <Icono>
      <rect className="access-accent" x="6" y="9" width="28" height="7" stroke="none" />
      <rect x="6" y="9" width="28" height="26" rx="1" />
      <path d="M6 16h28M13 5v7M27 5v7" />
      <path className="access-stroke" d="M14 25.5l4 4 8.5-8.5" strokeWidth="2.6" />
    </Icono>
  );
}

export function IconoMisSesiones() {
  return (
    <Icono>
      <rect className="access-accent" x="12" y="4" width="22" height="26" stroke="none" />
      <rect x="6" y="9" width="22" height="27" fill="#ffffff" />
      <path className="access-stroke" d="M10.5 17l1.6 1.6 3-3M10.5 24l1.6 1.6 3-3" strokeWidth="2.2" />
      <path d="M18 17h6M18 24h6M11 31h13" />
    </Icono>
  );
}

export function IconoTutor() {
  return (
    <Icono>
      <circle className="access-accent" cx="13" cy="13" r="5.5" />
      <path d="M3.5 35c0-6.5 4.2-11 9.5-11s9.5 4.5 9.5 11" />
      <circle cx="29" cy="18" r="4.2" />
      <path d="M22.5 35c0-5 2.9-8.4 6.5-8.4s6.5 3.4 6.5 8.4" />
      <path className="access-stroke" d="M19.5 8.5c3.5-2.6 8.4-2 10.6 1.6" />
      <path d="M30.6 6.4l-.4 3.9-3.8-.6" />
    </Icono>
  );
}

export function IconoRecursos() {
  return (
    <Icono>
      <path d="M20 11c-4.2-3-9.6-3.8-15-2.8v24c5.4-1 10.8-.2 15 2.8" fill="#ffffff" />
      <path d="M20 11c4.2-3 9.6-3.8 15-2.8v24c-5.4-1-10.8-.2-15 2.8" fill="#ffffff" />
      <path d="M20 11v24" />
      <path className="access-accent" d="M26 7.6v12l3-2.2 3 2.2V7.9" />
      <path className="access-stroke" d="M9 16c2.8-.5 5.4-.1 7.6 1M9 21.5c2.8-.5 5.4-.1 7.6 1" />
    </Icono>
  );
}

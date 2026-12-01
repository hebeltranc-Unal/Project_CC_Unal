export default function Escudo({ className = "" }) {
  return (
    <img
      className={className ? `escudo ${className}` : "escudo"}
      src="/img/Logo-unal.svg"
      alt=""
      width="590"
      height="757"
    />
  );
}

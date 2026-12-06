import styles from "./carregando.module.css";

export default function Carregando({ texto = "Carregando..." }) {
  return (
    <div className={`d-flex align-items-center justify-content-center gap-3 py-5 ${styles.carregando}`} role="status">
      <span className="spinner-border text-primary" aria-hidden="true" />
      <span>{texto}</span>
    </div>
  );
}

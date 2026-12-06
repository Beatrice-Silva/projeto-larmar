import Link from "next/link";
import styles from "./Rodape.module.css";

export default function Rodape() {
  return (
    <footer className={styles.rodape}>
      <div className="container py-4 d-flex flex-column flex-md-row justify-content-between align-items-center gap-3">
        <span className={styles.marca}>
          <i className="bi bi-water me-2" aria-hidden="true" />
          Resort LarMar
        </span>
        <small>Os serviços do resort em um só lugar.</small>
        <nav className="d-flex gap-3">
          <Link href="/servicos">Serviços</Link>
          <Link href="/categorias">Categorias</Link>
        </nav>
      </div>
    </footer>
  );
}

import { iconeDaCategoria } from "@/config/imagens";
import styles from "./FiltroCategoria.module.css";

// Não guarda o filtro: quem guarda é a página. O filtro só mostra e avisa.
// selecionada: o id escolhido (0 = todas). aoMudar: função da página.
export default function FiltroCategorias({ categorias, selecionada, aoMudar }) {
  return (
    <div className={`d-flex flex-wrap gap-2 ${styles.filtro}`} role="group" aria-label="Filtrar por categoria">
      <button
        type="button"
        className={`btn btn-sm rounded-pill ${selecionada === 0 ? "btn-primary" : "btn-outline-primary"}`}
        aria-pressed={selecionada === 0}
        onClick={() => aoMudar(0)}
      >
        <i className="bi bi-grid me-1" aria-hidden="true" />
        Todas
      </button>
      {categorias.map((categoria) => (
        <button
          key={categoria.id}
          type="button"
          className={`btn btn-sm rounded-pill ${selecionada === categoria.id ? "btn-primary" : "btn-outline-primary"}`}
          aria-pressed={selecionada === categoria.id}
          onClick={() => aoMudar(categoria.id)}
        >
          <i className={`bi ${iconeDaCategoria(categoria.nome)} me-1`} aria-hidden="true" />
          {categoria.nome}
        </button>
      ))}
    </div>
  );
}

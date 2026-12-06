import Link from "next/link";
import { fotoDaCategoria, iconeDaCategoria, fundo } from "@/config/imagens";
import { formatarDuracao, formatarPreco } from "@/lib/formatar";
import styles from "./CardServico.module.css";

// O card não guarda nada: recebe o serviço por props e mostra.
// O card inteiro é um Link para a página de detalhe.
export default function CardServico({ servico }) {
  return (
    <li className="col-12 col-md-6 col-lg-4">
      <Link href={`/servicos/${servico.id}`} className={`card h-100 border-0 ${styles.card}`}>
        <div className={styles.foto} style={fundo(fotoDaCategoria(servico.categoria))}>
          <span className={`vidro ${styles.etiqueta}`}>
            <i className={`bi ${iconeDaCategoria(servico.categoria)} me-1`} aria-hidden="true" />
            {servico.categoria}
          </span>
          {servico.status === "inativo" && (
            <span className={`badge text-bg-secondary ${styles.indisponivel}`}>Indisponível</span>
          )}
        </div>
        <div className="card-body">
          <h2 className={`h5 ${styles.nome}`}>{servico.nome}</h2>
          <p className="d-flex justify-content-between align-items-center mb-0">
            <span className={styles.duracao}>
              <i className="bi bi-clock me-1" aria-hidden="true" />
              {formatarDuracao(servico.duracaoMin)}
            </span>
            <strong className={styles.preco}>{formatarPreco(servico.preco)}</strong>
          </p>
        </div>
      </Link>
    </li>
  );
}

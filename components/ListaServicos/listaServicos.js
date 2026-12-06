import CardServico from "@/components/CardServico/CardServico";
import styles from "./ListaServicos.module.css";

// A lista não guarda nada: recebe os serviços (já filtrados pela página) por props.
// vazio: algo extra para mostrar quando não há serviços (por exemplo, um botão para a equipe).
export default function ListaServicos({ servicos, vazio }) {
  if (servicos.length === 0) {
    return (
      <div className={`text-center py-5 ${styles.vazio}`}>
        <i className={`bi bi-water ${styles.icone}`} aria-hidden="true" />
        <h2 className="h5 mt-3">Nenhum serviço por aqui ainda</h2>
        <p className="text-secondary mb-3">Quando houver serviços nesta categoria, eles aparecem aqui.</p>
        {vazio}
      </div>
    );
  }

  return (
    <ul className="row g-4 list-unstyled p-0 m-0">
      {servicos.map((servico) => (
        <CardServico key={servico.id} servico={servico} />
      ))}
    </ul>
  );
}

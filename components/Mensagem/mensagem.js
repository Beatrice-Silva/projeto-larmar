import styles from "./mensagem.module.css";

// tipo: "erro", "sucesso" ou "info". O texto vem em children.
const TIPOS = {
  erro: ["alert-danger", "bi-exclamation-triangle-fill"],
  sucesso: ["alert-success", "bi-check-circle-fill"],
  info: ["alert-info", "bi-info-circle-fill"],
};

export default function Mensagem({ tipo = "info", children }) {
  if (!children) return null; // sem texto, não mostra nada
  const [classe, icone] = TIPOS[tipo] ?? TIPOS.info;

  return (
    <div
      className={`alert ${classe} d-flex align-items-center gap-2 ${styles.mensagem}`}
      role={tipo === "erro" ? "alert" : "status"}
    >
      <i className={`bi ${icone}`} aria-hidden="true" />
      <div>{children}</div>
    </div>
  );
}


/*
<Mensagem tipo="erro">{erro}</Mensagem>
<Mensagem tipo="sucesso">Categoria cadastrada!</Mensagem>
{itens.lenght === 0 && <Mensagem>Nenhum item nesta categoria.</Mensagem>}
 
 */
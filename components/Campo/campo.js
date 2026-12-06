import styles from "./campo.module.css";

// Rótulo, entrada e mensagem de erro, no estilo do Bootstrap.
// multilinha: vira <textarea>. Com opções dentro (children): vira <select>.
export default function Campo({
  rotulo,
  id,
  erro,
  multilinha = false,
  children,
  ...resto
}) {
  let Tag = "input";
  if (multilinha) Tag = "textarea";
  if (children) Tag = "select";
  const base = Tag === "select" ? "form-select" : "form-control";

  return (
    <div className={`mb-3 ${styles.campo}`}>
      <label htmlFor={id} className="form-label fw-semibold">
        {rotulo}
      </label>
      <Tag
        id={id}
        className={`${base} ${erro ? "is-invalid" : ""} ${styles.entrada}`}
        aria-invalid={erro ? true : undefined}
        {...resto}
      >
        {children}
      </Tag>
      {erro && <div className="invalid-feedback">{erro}</div>}
    </div>
  );
}

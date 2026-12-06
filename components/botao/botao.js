import styles from "./botao.module.css";

const CLASSES = {
  principal: "btn-primary",
  secundario: "btn-outline-primary",
  perigo: "btn-danger",
};


export default function Botao({
  variante = "principal",
  children,
  type = "button",
  ...resto}) {
  return (
    <button 
    type = {type}
    className={`btn ${CLASSES[variante] ?? CLASSES.principal} ${styles.botao}`}
    {...resto}
    >
      {children}
    </button>
  );
}

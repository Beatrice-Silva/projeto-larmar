import styles from "./botao.module.css";

export default function Botao({
  variante = "principal",
  children,
  type = "button",
  ...resto}) {
  return (
    <button className={`${styles.botao} ${styles[variante]}`}
    {...resto}>
      {children}
    </button>
  );
}

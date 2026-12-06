import { fundo } from "@/config/imagens";
import styles from "./Banner.module.css";

// Faixa grande no topo da página: foto de fundo, bolhas e uma onda embaixo.
// imagem: endereço da foto (veja config/imagens.js). tamanho: "grande" ou "pequeno".
export default function Banner({ imagem, tamanho = "grande", children }) {
  return (
    <section
      className={`${styles.banner} ${tamanho === "grande" ? styles.grande : styles.pequeno}`}
      style={fundo(imagem)}
    >
      <div className={styles.cobertura} />
      <span className={`${styles.bolha} ${styles.bolha1}`} />
      <span className={`${styles.bolha} ${styles.bolha2}`} />
      <span className={`${styles.bolha} ${styles.bolha3}`} />
      <div className={`container ${styles.conteudo}`}>{children}</div>
      <svg
        className={styles.onda}
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0,64 C240,120 480,0 720,48 C960,96 1200,120 1440,40 L1440,120 L0,120 Z"
          fill="currentColor"
        />
      </svg>
    </section>
  );
}

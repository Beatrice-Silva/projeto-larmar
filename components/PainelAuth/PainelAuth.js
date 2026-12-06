import { imagens, fundo } from "@/config/imagens";
import styles from "./PainelAuth.module.css";

export default function PainelAuth({ 
  icone, 
  titulo, 
  subtitulo, 
  rodape, 
  children 
}) {
  return (
        <div className={styles.fundo} style={fundo(imagens.autenticacao)}>
      <div className={styles.veu} />
      <div className="container position-relative py-5">
        <div className="row justify-content-center">
          <div className="col-12 col-md-8 col-lg-5">
            <div className="vidro p-4 p-md-5">
              <div className="text-center mb-4">
                <span className={styles.icone}>
                  <i className={`bi ${icone}`} aria-hidden="true" />
                </span>
                <h1 className="h3 mt-3 mb-1">{titulo}</h1>
                <p className="text-secondary mb-0">{subtitulo}</p>
              </div>
              {children}
              {rodape && <div className="text-center mt-4 mb-0">{rodape}</div>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

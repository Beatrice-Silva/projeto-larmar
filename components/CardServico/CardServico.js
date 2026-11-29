"use client";

import Link from "next/link";
import { formatarDuracao, formatarPreco } from "@/lib/formatar";
import styles from "./CardServico.module.css"

export default function cardServico ({servico}){
    return(
      <li>
        <Link href={`/servicos/${servico.id}`} className={styles.card}>
        <span className={styles.categoria}>{servico.categoria}</span>
        <h2 className={styles.nome}>{servico.nome}</h2>
        <p className={styles.info}>
          {formatarDuracao(servico.duracaoMin)} · {formatarPreco(servico.preco)}
        </p>
        </Link>
      </li>
    )


}


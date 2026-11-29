"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import Botao from "@/components/Botao/botao";
import Mensagem from "@/components/Mensagem/mensagem";
import ModalConfirmacao from "@/components/ModalConfirmacao/ModalConfirmacao";
import { useSessao } from "@/lib/sessao";
import { formatarDuracao, formatarPreco } from "@/lib/formatar";
import { servicos } from "@/dados/exemplo";
import styles from "./detalhe.module.css";

export default function DetalheServico() {
  const { id } = useParams(); // sempre texto!
  const router = useRouter();
  const { usuario } = useSessao();
  const [confirmando, setConfirmando] = useState(false);

  const servico = servicos.find((s) => s.id === Number(id));

  if (!servico) {
    return (
      <>
        <Mensagem tipo="erro">Serviço não encontrado.</Mensagem>
        <Link href="/">Voltar para a lista</Link>
      </>
    );
  }

  const excluir = () => {
    setConfirmando(false);
    // etapa 3: aqui entra o DELETE na API
    router.push("/");
  };

  return (
    <article className={styles.detalhe}>
      <span className={styles.categoria}>{servico.categoria}</span>
      <h1>{servico.nome}</h1>
      <p className={styles.info}>
        {formatarDuracao(servico.duracaoMin)} · {formatarPreco(servico.preco)}
      </p>

      <div className={styles.acoes}>
        <Botao variante="secundario" type="button" onClick={() => router.back()}>
          ← Voltar
        </Botao>
        {usuario && (
          <>
            <Link href={`/servicos/${servico.id}/editar`} className={styles.editar}>
              Editar
            </Link>
            <Botao variante="perigo" type="button" onClick={() => setConfirmando(true)}>
              Excluir
            </Botao>
          </>
        )}
      </div>

      <ModalConfirmacao
        aberto={confirmando}
        titulo="Excluir serviço?"
        aoConfirmar={excluir}
        aoCancelar={() => setConfirmando(false)}
      >
        <p>&quot;{servico.nome}&quot; vai ser excluído. Não dá para desfazer.</p>
      </ModalConfirmacao>
    </article>
  );
}

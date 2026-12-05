"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import Botao from "@/components/botao/botao";
import Mensagem from "@/components/Mensagem/mensagem";
import ModalConfirmacao from "@/components/ModalConfirmacao/ModalConfirmacao";
import Carregando from "@/carregando/carregando";
import { useSessao, ehEquipe } from "@/lib/sessao";
import { chamarApi } from "@/lib/api";
import { formatarDuracao, formatarPreco } from "@/lib/formatar";
import styles from "./detalhe.module.css";


export default function DetalheServico() {
  const { id } = useParams(); // sempre texto!
  const router = useRouter();
  const { usuario } = useSessao();
  const [ servico, setServico] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const [confirmando, setConfirmando] = useState(false);
  const [erroExcluir, setErroExcluir] = useState("");

  useEffect(() => {
    chamarApi(`/servicos/${id}`)
      .then((dados) => setServico(dados))
      .catch((e) => setErro(e.message))
      .finally(() => setCarregando(false));
  }, [id]);

  const excluir = async () => {
    setConfirmando(false);
    setErroExcluir("");
    try{
      await chamarApi(`/servicos/${id}`, {method: "DELETE"});
      router.push("/"); //inicio 
    }catch(e){
      setErroExcluir(e.message);
    }
  };
  if(carregando) return <Carregando />;

  if(erro || !servico){
    return(
      <>
      <Mensagem tipo="erro">
        {erro || "Serviço não encontrado."}
        </Mensagem>
      
      <Link href="/"> Voltar para a lista</Link>
      </>
    )
  }


  return (
    <article className={styles.detalhe}>
      <span className={styles.categoria}>{servico.categoria}</span>
      <h1>{servico.nome}</h1>
      <p className={styles.info}>
        {formatarDuracao(servico.duracaoMin)} · {formatarPreco(servico.preco)}
      </p>

      <Mensagem tipo="erro">
        {erroExcluir}
      </Mensagem>

      <div className={styles.acoes}>
        <Botao variante="secundario" type="button" onClick={() => router.back()}>
          ← Voltar
        </Botao>
        {ehEquipe(usuario) && (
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

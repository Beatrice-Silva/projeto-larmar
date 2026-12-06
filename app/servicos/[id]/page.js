"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import Banner from "@/components/Banner/Banner";
import Botao from "@/components/botao/botao";
import Mensagem from "@/components/Mensagem/mensagem";
import ModalConfirmacao from "@/components/ModalConfirmacao/ModalConfirmacao";
import Carregando from "@/carregando/carregando";
import { useSessao, ehEquipe } from "@/lib/sessao";
import { chamarApi } from "@/lib/api";
import { formatarDuracao, formatarPreco } from "@/lib/formatar";
import { fotoDaCategoria, iconeDaCategoria } from "@/config/imagens";
import styles from "./detalhe.module.css";

export default function DetalheServico() {
  const { id } = useParams(); // sempre texto!
  const router = useRouter();
  const { usuario } = useSessao();
  const [servico, setServico] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const [confirmando, setConfirmando] = useState(false);
  const [erroExcluir, setErroExcluir] = useState("");

  useEffect(() => {
    chamarApi(`/servicos/${id}`)
      .then((dados) => setServico(dados))
      .catch((e) => setErro(e.message)) // ex.: 404 "Serviço não encontrado"
      .finally(() => setCarregando(false));
  }, [id]);

  const excluir = async () => {
    setConfirmando(false);
    setErroExcluir("");
    try {
      await chamarApi(`/servicos/${id}`, { method: "DELETE" });
      router.push("/servicos");
    } catch (e) {
      setErroExcluir(e.message);
    }
  };

  if (carregando) return <Carregando />;

  if (erro || !servico) {
    return (
      <div className="container py-5">
        <Mensagem tipo="erro">{erro || "Serviço não encontrado."}</Mensagem>
        <Link href="/servicos" className="btn btn-outline-primary rounded-pill">
          <i className="bi bi-arrow-left me-1" aria-hidden="true" />
          Voltar para os serviços
        </Link>
      </div>
    );
  }

  const disponivel = servico.status === "ativo";

  return (
    <>
      <Banner imagem={fotoDaCategoria(servico.categoria)} tamanho="pequeno">
        <div className="vidro p-4 d-inline-block">
          <span className={styles.categoria}>
            <i className={`bi ${iconeDaCategoria(servico.categoria)} me-1`} aria-hidden="true" />
            {servico.categoria}
          </span>
          <h1 className="h2 mt-2 mb-0">{servico.nome}</h1>
        </div>
      </Banner>

      <article className="container pb-5">
        <div className="row g-3 mb-4">
          <div className="col-6 col-md-4">
            <div className={`vidro-claro ${styles.dado}`}>
              <i className="bi bi-clock" aria-hidden="true" />
              <span>Duração</span>
              <strong>{formatarDuracao(servico.duracaoMin)}</strong>
            </div>
          </div>
          <div className="col-6 col-md-4">
            <div className={`vidro-claro ${styles.dado}`}>
              <i className="bi bi-tag" aria-hidden="true" />
              <span>Preço</span>
              <strong>{formatarPreco(servico.preco)}</strong>
            </div>
          </div>
          <div className="col-12 col-md-4">
            <div className={`vidro-claro ${styles.dado}`}>
              <i className={`bi ${disponivel ? "bi-check2-circle" : "bi-slash-circle"}`} aria-hidden="true" />
              <span>Situação</span>
              <strong>{disponivel ? "Disponível" : "Indisponível"}</strong>
            </div>
          </div>
        </div>

        <Mensagem tipo="erro">{erroExcluir}</Mensagem>

        <div className="d-flex flex-wrap gap-2">
          <Botao variante="secundario" type="button" onClick={() => router.back()}>
            <i className="bi bi-arrow-left me-1" aria-hidden="true" />
            Voltar
          </Botao>
          {ehEquipe(usuario) && (
            <>
              <Link href={`/servicos/${servico.id}/editar`} className="btn btn-outline-primary rounded-pill">
                <i className="bi bi-pencil me-1" aria-hidden="true" />
                Editar
              </Link>
              <Botao variante="perigo" type="button" onClick={() => setConfirmando(true)}>
                <i className="bi bi-trash me-1" aria-hidden="true" />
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
    </>
  );
}
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Banner from "@/components/Banner/Banner";
import { chamarApi } from "@/lib/api";
import { useSessao } from "@/lib/sessao";
import { imagens, fotoDaCategoria, iconeDaCategoria, fundo } from "@/config/imagens";
import styles from "./page.module.css";

// Textos da página: troque à vontade pelos dados reais do resort.
const DESTAQUES = [
  { icone: "bi-tag", texto: "Preço e duração de cada serviço sempre à vista" },
  { icone: "bi-arrow-repeat", texto: "Catálogo mantido e atualizado pela equipe do resort" },
  { icone: "bi-phone", texto: "Acesso pelo celular, sem precisar ligar para a recepção" },
];

// ATENÇÃO: o agendamento de horários ainda não existe no sistema.
// Se for apresentar antes de fazê-lo, troque o texto do passo 3.
const PASSOS = [
  { icone: "bi-person-plus", titulo: "Crie sua conta", texto: "Cadastre-se em poucos segundos com nome, e-mail e senha." },
  { icone: "bi-stars", titulo: "Escolha os serviços", texto: "Veja spa, gastronomia, lazer e passeios, com a duração e o preço de cada um." },
  { icone: "bi-calendar-check", titulo: "Agende e aproveite", texto: "Marque o seu horário e aproveite a estadia sem filas." },
];

// Rota "/": apresenta o resort. O catálogo completo fica em /servicos.
export default function PaginaInicial() {
  const { carregando, usuario } = useSessao();
  const [categorias, setCategorias] = useState([]);

  useEffect(() => {
    chamarApi("/categorias")
      .then((lista) => setCategorias(lista))
      .catch(() => setCategorias([])); // sem API, a página continua bonita, só sem a seção de experiências
  }, []);

  const visitante = !carregando && !usuario;

  return (
    <>
      <Banner imagem={imagens.bannerPrincipal}>
        <div className="row">
          <div className="col-lg-7">
            <div className={`vidro p-4 p-md-5 ${styles.heroCard}`}>
              <span className={styles.selo}>
                <i className="bi bi-water me-2" aria-hidden="true" />
                Resort LarMar
              </span>
              <h1 className={styles.titulo}>
                Seu resort, <span className={styles.destaque}>seus horários</span>
              </h1>
              <p className={styles.subtitulo}>
                No LarMar, o próprio hóspede escolhe e agenda os serviços da estadia: spa,
                gastronomia, lazer e passeios, tudo em um só lugar.
              </p>
              <div className="d-flex flex-wrap gap-2">
                <Link href="/servicos" className="btn btn-primary btn-lg rounded-pill">
                  <i className="bi bi-stars me-2" aria-hidden="true" />
                  Ver serviços
                </Link>
                {visitante && (
                  <>
                    <Link href="/login" className="btn btn-outline-primary btn-lg rounded-pill">
                      Entrar
                    </Link>
                    <Link href="/cadastro" className="btn btn-outline-primary btn-lg rounded-pill">
                      Criar conta
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </Banner>

      <section className="container py-5">
        <div className="row align-items-center g-5">
          <div className="col-lg-6 order-2 order-lg-1">
            <p className={styles.sobretitulo}>O resort</p>
            <h2 className="mb-3">Conheça o LarMar</h2>
            <p>
              O LarMar é um resort pensado para você relaxar sem improviso. Em vez de ligar para
              a recepção para saber quanto custa cada serviço e quanto tempo ele demora, o hóspede
              consulta tudo aqui, com preço e duração à vista.
            </p>
            <p>
              Massagens, jantares, aulas, passeios: a equipe do resort mantém o catálogo
              atualizado e você escolhe o que combina com a sua estadia.
            </p>
            <ul className="list-unstyled mt-4 d-grid gap-3">
              {DESTAQUES.map((item) => (
                <li key={item.texto} className="d-flex align-items-center gap-3">
                  <span className={styles.iconeRedondo}>
                    <i className={`bi ${item.icone}`} aria-hidden="true" />
                  </span>
                  <span>{item.texto}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-lg-6 order-1 order-lg-2">
            <div
              className={styles.foto}
              style={fundo(imagens.sobreNos)}
              role="img"
              aria-label="Foto do resort LarMar"
            />
          </div>
        </div>
      </section>

      {categorias.length > 0 && (
        <section className={styles.faixa}>
          <div className="container py-5">
            <div className="text-center mb-4">
              <p className={styles.sobretitulo}>Experiências</p>
              <h2 className="mb-2">Para cada momento da sua estadia</h2>
              <p className="text-secondary mb-0">Escolha uma categoria e veja os serviços disponíveis.</p>
            </div>
            <div className="row g-3 g-md-4">
              {categorias.map((categoria) => (
                <div key={categoria.id} className="col-6 col-md-4 col-lg-3">
                  <Link
                    href={`/servicos?categoria=${categoria.id}`}
                    className={styles.categoria}
                    style={fundo(fotoDaCategoria(categoria.nome))}
                  >
                    <span className={`vidro ${styles.rotulo}`}>
                      <i className={`bi ${iconeDaCategoria(categoria.nome)} me-2`} aria-hidden="true" />
                      {categoria.nome}
                    </span>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="container py-5">
        <div className="text-center mb-4">
          <p className={styles.sobretitulo}>Como funciona</p>
          <h2>Três passos simples</h2>
        </div>
        <div className="row g-4">
          {PASSOS.map((passo, indice) => (
            <div key={passo.titulo} className="col-md-4">
              <div className={`vidro-claro h-100 p-4 text-center ${styles.passo}`}>
                <span className={styles.numero}>{indice + 1}</span>
                <span className={styles.iconePasso}>
                  <i className={`bi ${passo.icone}`} aria-hidden="true" />
                </span>
                <h3 className="h5 mt-3">{passo.titulo}</h3>
                <p className="text-secondary mb-0">{passo.texto}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="container pb-4">
        <div className={styles.chamada}>
          <h2 className="mb-2">Pronto para planejar a sua estadia?</h2>
          <p className="mb-4">Veja tudo o que o LarMar oferece.</p>
          <div className="d-flex flex-wrap justify-content-center gap-2">
            <Link href="/servicos" className="btn btn-light btn-lg rounded-pill">
              Ver serviços
            </Link>
            {visitante && (
              <Link href="/cadastro" className="btn btn-outline-light btn-lg rounded-pill">
                Criar conta
              </Link>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

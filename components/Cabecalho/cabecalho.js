"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Botao from "@/components/botao/botao";
import { useSessao, entrar, sair, pegarToken, ehEquipe } from "@/lib/sessao";
import { chamarApi } from "@/lib/api";
import styles from "./cabecalho.module.css";

export default function Cabecalho() {
  const caminho = usePathname(); // "/servicos/novo"
  const router = useRouter();
  const { carregando, usuario } = useSessao();
  const [aberto, setAberto] = useState(false); // menu no celular
  const equipe = ehEquipe(usuario);

  // "Novo serviço" só aparece para a equipe (admin e recepcionista)
  const logado = !!usuario;
  const papelSalvo = usuario?.papel;
  useEffect(() => {
    if (!logado) return;
    chamarApi("/auth/me")
      .then((dados) => {
        if (dados.papel !== papelSalvo) entrar(pegarToken(), dados.nome, dados.papel);
      })
      .catch((e) => {
        if (e.status === 401) sair(); // token vencido ou inválido: volta a ser visitante
      });
  }, [logado, papelSalvo]);

  // "Novo serviço" só aparece para a equipe (admin e recepcionista)
  const links = [
    { href: "/", texto: "Início", icone: "bi-house-door" },
    { href: "/servicos", texto: "Serviços", icone: "bi-stars" },
    { href: "/categorias", texto: "Categorias", icone: "bi-tags" },
  ];
  if (equipe) links.push({ href: "/servicos/novo", texto: "Novo serviço", icone: "bi-plus-circle" });

  const fechar = () => setAberto(false);

  const fazerLogout = () => {
    sair();
    fechar();
    router.push("/");
  };

  return (
    <header className={`sticky-top ${styles.cabecalho}`}>
      <nav className="navbar navbar-expand-lg container">
        <Link href="/" className="navbar-brand d-flex align-items-center gap-2" onClick={fechar}>
          <span className={styles.logo}>
            <i className="bi bi-water" aria-hidden="true" />
          </span>
          <span>
            <span className={styles.nome}>Resort LarMar</span>
            <span className={styles.lema}>Agendamentos práticos e rápidos</span>
          </span>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          aria-label="Abrir ou fechar o menu"
          aria-expanded={aberto}
          aria-controls="menu-principal"
          onClick={() => setAberto(!aberto)}
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div id="menu-principal" className={`collapse navbar-collapse ${aberto ? "show" : ""}`}>
          <ul className="navbar-nav ms-lg-auto align-items-lg-center gap-lg-1">
            {links.map((link) => (
              <li key={link.href} className="nav-item">
                <Link
                  href={link.href}
                  className={`nav-link ${caminho === link.href ? "active" : ""}`}
                  aria-current={caminho === link.href ? "page" : undefined}
                  onClick={fechar}
                >
                  <i className={`bi ${link.icone} me-1`} aria-hidden="true" />
                  {link.texto}
                </Link>
              </li>
            ))}
          </ul>

          <div className="d-flex flex-column flex-lg-row align-items-lg-center gap-2 ms-lg-3 mt-3 mt-lg-0">
            {carregando ? null : usuario ? (
              <>
                <span className={styles.saudacao}>
                  <i className="bi bi-person-circle me-1" aria-hidden="true" />
                  Olá, {usuario.nome}
                  {equipe && <span className={`badge ms-2 ${styles.papel}`}>{usuario.papel}</span>}
                </span>
                <Botao variante="secundario" type="button" onClick={fazerLogout}>
                  <i className="bi bi-box-arrow-right me-1" aria-hidden="true" />
                  Sair
                </Botao>
              </>
            ) : (
              <>
                <Link href="/login" className="btn btn-outline-primary rounded-pill" onClick={fechar}>
                  Entrar
                </Link>
                <Link href="/cadastro" className="btn btn-primary rounded-pill" onClick={fechar}>
                  Criar conta
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
}


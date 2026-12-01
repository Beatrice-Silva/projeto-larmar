"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Botao from "@/components/Botao/botao";
import { useSessao, sair, ehEquipe } from "@/lib/sessao";
import styles from "./cabecalho.module.css";

export default function Cabecalho() {
  const caminho = usePathname(); // a rota atual, ex.: "/servicos/novo"
  const router = useRouter();
  const { usuario } = useSessao();

  // "Novo serviço" só aparece para a equipe (admin e recepcionista)
  const links = [
    { href: "/", texto: "Serviços" },
    { href: "/categorias", texto: "Categorias" },
  ];
  if (ehEquipe(usuario)) links.push({ href: "/servicos/novo", texto: "Novo serviço" });

  const fazerLogout = () => {
    sair();
    router.push("/");
  };

  return (
    <header className={styles.cabecalho}>
      <div>
        <Link href="/" className={styles.marca}>
          Resort LarMar
        </Link>
        <p className={styles.lema}>Agendamentos práticos e rápidos</p>
      </div>
      <nav className={styles.menu}>
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={caminho === link.href ? styles.ativo : styles.link}
          >
            {link.texto}
          </Link>
        ))}
        {usuario ? (
          <>
            <span>Olá, {usuario.nome}</span>
            <Botao variante="secundario" type="button" onClick={fazerLogout}>
              Sair
            </Botao>
          </>
        ) : (
          <>
            <Link href="/login" className={styles.link}>
              Entrar
            </Link>
            <Link href="/cadastro" className={styles.link}>
              Criar conta
            </Link>
          </>
        )}
      </nav>
    </header>
  );
}

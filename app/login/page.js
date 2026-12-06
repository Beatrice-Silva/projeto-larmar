"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import PainelAuth from "@/components/PainelAuth/PainelAuth";
import Campo from "@/components/Campo/campo";
import Botao from "@/components/botao/botao";
import Mensagem from "@/components/Mensagem/mensagem";
import { entrar } from "@/lib/sessao";
import { chamarApi } from "@/lib/api";

//Rota "/login"
export default function Login() {
  const router = useRouter();
  const cadastrado = useSearchParams().get("cadastro") === "ok"; // veio do cadastro
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [enviando, setEnviando] = useState(false);

  const enviar = async (event) => {
    event.preventDefault();
    if (email.trim() === "" || senha === "") {
      setErro("Preencha e-mail e senha.");
      return;
    }
    setEnviando(true);
    setErro("");

    try {
      const resposta = await chamarApi("/auth/login", {
        method: "POST",
        body: { email, senha },
      });
      entrar(resposta.token, resposta.usuario.nome, resposta.usuario.papel);
      router.replace("/servicos"); // replace: o "voltar" não volta para o login
    } catch (e) {
      setErro(e.message);
      setEnviando(false);
    }
  };

  return (
    <PainelAuth
      icone="bi-box-arrow-in-right"
      titulo="Entrar"
      subtitulo="Acesse a sua conta no Resort LarMar."
      rodape={
        <>
          Não tem conta? <Link href="/cadastro">Criar conta</Link>
        </>
      }
    >
      <form onSubmit={enviar} noValidate>
        <Mensagem tipo="sucesso">
          {cadastrado && !erro ? "Conta cadastrada com sucesso! Agora faça o login." : ""}
        </Mensagem>
        <Mensagem tipo="erro">{erro}</Mensagem>
        <Campo
          rotulo="E-mail"
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <Campo
          rotulo="Senha"
          id="senha"
          type="password"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
        />
        <div className="d-grid">
          <Botao type="submit" disabled={enviando}>
            {enviando ? "Entrando..." : "Entrar"}
          </Botao>
        </div>
      </form>
    </PainelAuth>
  );
}

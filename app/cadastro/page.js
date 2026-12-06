"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import PainelAuth from "@/components/PainelAuth/PainelAuth";
import Campo from "@/components/Campo/campo";
import Botao from "@/components/botao/botao";
import Mensagem from "@/components/Mensagem/mensagem";
import { chamarApi } from "@/lib/api";


//Rota: /cadastro
export default function Cadastro() {
  const router = useRouter();
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [enviando, setEnviando] = useState(false);

  const enviar = async (event) => {
    event.preventDefault();
    if (nome.trim() === "" || email.trim() === "" || senha === "") {
      setErro("Preencha nome, e-mail e senha.");
      return;
    }
    if (senha.length < 6) {
      setErro("A senha precisa ter pelo menos 6 caracteres.");
      return;
    }
    setEnviando(true);
    setErro("");
    try {
      await chamarApi("/auth/cadastro", {
        method: "POST",
        body: { nome, email, senha },
      });
      router.replace("/login?cadastro=ok"); // o login mostra o aviso de conta criada
    } catch (e) {
      // ex.: 409 "Este e-mail já está cadastrado"
      setErro(e.message);
      setEnviando(false);
    }
  };

  return (
    <PainelAuth
      icone="bi-person-plus"
      titulo="Criar conta"
      subtitulo="Preencha os campos abaixo para criar sua conta."
      rodape={
        <>
          Já tem uma conta? <Link href="/login">Faça login</Link>
        </>
      }
    >
      <form onSubmit={enviar} noValidate>
        <Mensagem tipo="erro">{erro}</Mensagem>
        <Campo
          rotulo="Nome"
          id="nome"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        />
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
            {enviando ? "Criando..." : "Criar conta"}
          </Botao>
        </div>
      </form>
    </PainelAuth>
  );
}
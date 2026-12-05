"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Campo from "@/components/Campo/campo";
import Botao from "@/components/botao/botao";
import Mensagem from "@/components/Mensagem/mensagem";
import { chamarApi } from "@/lib/api";
import styles from "./cadastro.module.css";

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
      router.replace("/auth/login");
    } catch (e) {
      // ex.: 409 "Este e-mail já está cadastrado"
      setErro(e.message);
      setEnviando(false);
    }
  };

  return (
    <form className={styles.cadastro} onSubmit={enviar} noValidate>
      <h1>Criar conta</h1>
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
       <Botao type="submit" disabled={enviando}>
        {enviando ? "Criando..." : "Criar conta"}
      </Botao> 
    </form>
  );
}

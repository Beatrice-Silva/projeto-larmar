"use client";

import { useState } from "react";
import styles from "./login.module.css";
import { useRouter } from "next/navigation";
import Campo from "@/components/Campo/campo";
import Botao from "@/components/Botao/botao";
import Mensagem from "@/components/Mensagem/mensagem";
import { entrar } from "@/lib/sessao";
import { chamarApi } from "@/lib/api";


//Rota "/login"
export default function Login() {
  const router = useRouter();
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
    // etapa 3: aqui entra o POST /login
    setEnviando(true);
    setErro("");
    
    try {
      const resposta = await chamarApi("/auth/login", {
        method: "POST",
        body: { email, senha }
      });
      entrar(resposta.token, resposta.usuario.nome, resposta.usuario.papel);
      router.replace("/");
      //nao volta para o login

    } catch (e) {
      setErro(e.message);
      setEnviando(false);
    }

  };
 
  return (
    <form className={styles.login} onSubmit={enviar} noValidate>
      <h1>Entrar</h1>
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
      <Botao type="submit" disabled={enviando}>
        {enviando ? "Entrando..." : "Entrar"}
      </Botao>
    </form>
  );
}

"use client";

import { useEffect, useState } from "react";
import styles from "./categorias.module.css";
import Campo from "@/components/Campo/campo";
import Botao from "@/components/botao/botao";
import Mensagem from "@/components/Mensagem/mensagem";
import Carregando from "@/carregando/carregando";
import { useSessao, ehEquipe } from "@/lib/sessao";
import { chamarApi } from "@/lib/api";
import { iconeDaCategoria } from "@/config/imagens";


 export default function PaginaCategorias() {
  const { usuario } = useSessao();
  const [categorias, setCategorias] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [nome, setNome] = useState("");
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");
  const [salvando, setSalvando] = useState(false);

  useEffect(() => {
    chamarApi("/categorias")
      .then((lista) => setCategorias(lista))
      .catch((e) => setErro(e.message))
      .finally(() => setCarregando(false));
  }, []);

  const cadastrar = async (event) => {
    event.preventDefault();
    setSucesso("");
    setErro("");
    if (nome.trim() === "") {
      setErro("Informe o nome da categoria.");
      return;
    }
    setSalvando(true);
    try {
      const nova = await chamarApi("/categorias", {
        method: "POST",
        body: { nome: nome.trim() },
      });
      setCategorias([...categorias, nova]);
      setNome("");
      setSucesso("Categoria cadastrada!");
    } catch (e) {
      // ex.: 409 "Essa categoria já existe"
      setErro(e.message);
    } finally {
      setSalvando(false);
    }
  };

  if (carregando) return <Carregando />;

  const equipe = ehEquipe(usuario);

  return (
    <div className="container py-5">
      <h1 className="mb-1">
        <i className="bi bi-tags me-2" aria-hidden="true" />
        Categorias
      </h1>
      <p className="text-secondary mb-4">Os grupos em que os serviços do resort estão organizados.</p>

      {categorias.length === 0 && !erro && <Mensagem>Nenhuma categoria cadastrada.</Mensagem>}
      {!equipe && <Mensagem tipo="erro">{erro}</Mensagem>}

      <ul className="row g-3 list-unstyled p-0 m-0 mb-5">
        {categorias.map((categoria) => (
          <li key={categoria.id} className="col-6 col-md-4 col-lg-3">
            <div className={`vidro-claro ${styles.item}`}>
              <i className={`bi ${iconeDaCategoria(categoria.nome)}`} aria-hidden="true" />
              <span>{categoria.nome}</span>
            </div>
          </li>
        ))}
      </ul>

      {equipe && (
        <form className={`vidro-claro p-4 ${styles.formulario}`} onSubmit={cadastrar} noValidate>
          <h2 className="h5 mb-3">Nova categoria</h2>
          <Mensagem tipo="erro">{erro}</Mensagem>
          <Mensagem tipo="sucesso">{sucesso}</Mensagem>
          <Campo
            rotulo="Nome"
            id="nome"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
          />
          <Botao type="submit" disabled={salvando}>
            {salvando ? "Salvando..." : "Cadastrar"}
          </Botao>
        </form>
      )}
    </div>
  );
}

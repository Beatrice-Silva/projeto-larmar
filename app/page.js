"use client";

import { useEffect, useState } from "react";
import FiltroCategorias from "@/components/FiltroCategoria/FiltroCategoria";
import ListaServicos from "@/components/ListaServicos/ListaServicos";
import Mensagem from "@/components/Mensagem/mensagem";
import Carregando from "@/carregando/carregando";
import { chamarApi } from "@/lib/api";

// Rota "/": a listagem. A página busca os dados e guarda o filtro; os componentes só mostram.
export default function PaginaInicial() {
  const [servicos, setServicos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [categoria, setCategoria] = useState(0); // 0 = todas
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  useEffect(() => {
    Promise.all([chamarApi("/servicos"), chamarApi("/categorias")])
      .then(([listaServicos, listaCategorias]) => {
        setServicos(listaServicos);
        setCategorias(listaCategorias);
      })
      .catch((e) => setErro(e.message))
      .finally(() => setCarregando(false));
  }, []);

  if (carregando) return <Carregando />;
  if (erro) return <Mensagem tipo="erro">{erro}</Mensagem>;

  // derivar em vez de guardar: a lista filtrada é calculada a cada render
  const visiveis =
    categoria === 0 ? servicos : servicos.filter((s) => s.categoriaId === categoria);

  return (
    <>
      <h1>Serviços</h1>
      <FiltroCategorias
        categorias={categorias}
        selecionada={categoria}
        aoMudar={setCategoria}
      />
      <ListaServicos servicos={visiveis} />
    </>
  );
}

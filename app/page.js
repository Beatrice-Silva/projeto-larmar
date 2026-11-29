"use client";

import { useState } from "react";
import FiltroCategorias from 
"@/components/FiltroCategoria/FiltroCategoria";
import ListaServicos 
from "@/components/ListaServicos/ListaServicos";
import { servicos, categorias } from "@/dados/exemplo";

// Rota "/": a listagem. A página guarda o filtro; os componentes só mostram.
export default function PaginaInicial() {
  const [categoria, setCategoria] = useState(0); // 0 = todas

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

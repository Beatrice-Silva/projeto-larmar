"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import Banner from "@/components/Banner/Banner";
import FiltroCategorias from "@/components/FiltroCategoria/FiltroCategoria";
import ListaServicos from "@/components/ListaServicos/listaServicos";
import Mensagem from "@/components/Mensagem/mensagem";
import Carregando from "@/carregando/carregando";
import { chamarApi } from "@/lib/api";
import { useSessao, ehEquipe } from "@/lib/sessao";
import { imagens } from "@/config/imagens";
import styles from "./servico.module.css";


export default function PaginaServicos() {
  const parametros = useSearchParams();
  const { usuario } = useSessao();
  const [servicos, setServicos] = useState([]);
  const [categorias, setCategorias] = useState([]);
 
  const [categoria, setCategoria] = useState(() => Number(parametros.get("categoria")) || 0);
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

  // derivar em vez de guardar: a lista filtrada é calculada a cada render
  const visiveis =
    categoria === 0 ? servicos : servicos.filter((s) => s.categoriaId === categoria);

  return (
    <>
      <Banner imagem={imagens.bannerServicos} tamanho="pequeno">
        <div className={`vidro p-4 ${styles.titulo}`}>
          <h1 className="h2 mb-1">Serviços do resort</h1>
          <p className="mb-0 text-secondary">
            Escolha uma categoria e veja a duração e o preço de cada serviço.
          </p>
        </div>
      </Banner>

      <div className="container pb-5">
        {carregando && <Carregando />}
        {!carregando && erro && <Mensagem tipo="erro">{erro}</Mensagem>}
        {!carregando && !erro && (
          <>
            <FiltroCategorias
              categorias={categorias}
              selecionada={categoria}
              aoMudar={setCategoria}
            />
            <div className="mt-4">
              <ListaServicos
                servicos={visiveis}
                vazio={
                  ehEquipe(usuario) && (
                    <Link href="/servicos/novo" className="btn btn-primary rounded-pill">
                      <i className="bi bi-plus-lg me-1" aria-hidden="true" />
                      Cadastrar serviço
                    </Link>
                  )
                }
              />
            </div>
          </>
        )}
      </div>
    </>
  );
}

"use client"

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import RotaProtegida from "@/components/RotaProtegida/RotaProtegida";
import FormServico from "@/components/FormServico/formServico";
import Mensagem from "@/components/Mensagem/mensagem";
import Carregando from "@/carregando/carregando";
import { chamarApi } from "@/lib/api";

//Rota /servicos/novo; ganha da pasta [id]
export default function NovoServico() {
    const router = useRouter();
    const [categorias, setCategorias] = useState([]);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState("");

    useEffect(() => {
        chamarApi("/categorias")
        .then((lista) => setCategorias(lista))
        .catch((e) => setErro(e.message))
        .finally(() => setCarregando(false));
    }, [])

 const salvar = async (dados) => {
  await chamarApi("/servicos", {
    method: "POST",
    body: {
      nome: dados.nome.trim(),
      duracaoMin: Number(dados.duracaoMin),
      preco: Number(String(dados.preco).replace(",", ".")),
      status: dados.status,
      categoriaId: Number(dados.categoriaId),
    },
  });
  router.push("/servicos");
};

    return(
        <RotaProtegida somenteEquipe>
            <div className="container py-5">
                <div className="row justify-content-center">
                    <div className="col-lg-7">
                        <div className="vidro-claro p-4 p-md-5">
                            <h1 className="h3 mb-4">
                                <i className="bi bi-plus-circle me-2" aria-hidden="true" />
                                Novo serviço
                            </h1>
                            {carregando && <Carregando />}
                            {!carregando && erro && <Mensagem tipo="erro">{erro}</Mensagem>}
                            {!carregando && !erro && (
                                <FormServico key="novo"
                                    categorias={categorias}
                                    aoSalvar={salvar}
                                />
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </RotaProtegida>
    )

}

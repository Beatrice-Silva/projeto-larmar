"use client"

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import FormServico from "@/components/FormServico/formServico";
import RotaProtegida from "@/components/RotaProtegida/RotaProtegida";
import Mensagem from "@/components/Mensagem/mensagem";
import Carregando from "@/carregando/carregando";
import { chamarApi } from "@/lib/api";

export default function EditarServico() {
    const { id } = useParams();
    const router = useRouter();
    const [servico, setServico] = useState(null);
    const [categorias, setCategorias] = useState([]);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState("");

    useEffect(() => {
        Promise.all([chamarApi(`/servicos/${id}`), chamarApi("/categorias")])
            .then(([dadosServico, listaCategorias]) => {
                setServico(dadosServico);
                setCategorias(listaCategorias);
            })
            .catch((e) => setErro(e.message))
            .finally(() => setCarregando(false));
    }, [id]);

   const salvar = async (dados) => {
    await chamarApi("/servicos/${id}", {
    method: "POST",
    body: {
      nome: dados.nome.trim(),
      duracaoMin: Number(dados.duracaoMin),
      preco: Number(String(dados.preco).replace(",", ".")),
      status: dados.status,
      categoriaId: Number(dados.categoriaId),
        },
        });

    router.push("/servicos/${id}");
    }       

        
    

    return (
        <RotaProtegida somenteEquipe>
            <div className="container py-5">
                <div className="row justify-content-center">
                    <div className="col-lg-7">
                        <div className="vidro-claro p-4 p-md-5">
                            <h1 className="h3 mb-4">
                                <i className="bi bi-pencil me-2" aria-hidden="true" />
                                Editar serviço
                            </h1>
                            {carregando && <Carregando />}
                            {!carregando && erro && <Mensagem tipo="erro">{erro}</Mensagem>}
                            {!carregando && servico && (
                                <FormServico key={servico.id}
                                    categorias={categorias}
                                    servicoInicial={servico}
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

"use client"

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import RotaProtegida from "@/components/Mensagem/RotaProtegida";
import FormServico from "@/components/FormServico/FormServico";
import Mensagem from "@/components/Mensagem/mensagem";
import Carregando from "@/carregando/carregando";
import { categorias } from "@/dados/exemplo";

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
        const { nome, descricao, preco, status, categoriaId } = dados;
        await  chamarApi("/servicos", {
            method: "POST",
            body: { nome, duracaoMin, preco, status, categoriaId }
        });
        router.push("/");
    }

    return(
        <RotaProtegida somenteEquipe>
            <h1>Novo Serviço</h1>
            {carregando && <Carregando />}
            {!carregando && !erro && <Mensagem tipo="erro">{erro}</Mensagem>}
            {!carregando && !erro &&(
                <FormServico
                categorias={categorias}
                aoSalvar={salvar}
            />
            )}
        </RotaProtegida>
    )

} 
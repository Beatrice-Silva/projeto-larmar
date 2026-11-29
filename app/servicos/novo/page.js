"use client"

import { useRouter } from "next/navigation";
import RotaProtegida from "@/components/Mensagem/RotaProtegida";
import FormServico from "@/components/FormServico/FormServico";
import { categorias } from "@/dados/exemplo";

//Rota /servicos/novo; ganha da pasta [id]
export default function NovoServico() {
    const router = useRouter();

    const salvar = async (dados) => {
        console.log("Salvar:", dados);
        router.push("/");
    }

    return(
        <RotaProtegida>
            <h1>Novo Serviço</h1>
            <FormServico
                categorias={categorias}
                aoSalvar={salvar}
            />
        </RotaProtegida>
    )

} 
"use client"

import { useParams, useRouter } from "next/navigation";
import FormServico from "@/components/FormServico/FormServico";
import RotaProtegida from "@/components/Mensagem/RotaProtegida";
import Mensagem from "@/components/Mensagem/mensagem";
import { servicos, categorias } from "@/dados/exemplo";   

export default function EditarServico() {
    const { id } = useParams();
    const router = useRouter();
    const servico = servicos.find((s) => s.id === Number(id));

    const salvar = async (dados) => {
        console.log("Atualizar", id, dados );
        router.push(`/servicos/${id}`);
    }
 
    return (
        <RotaProtegida>
            <h1>Editar Serviço</h1>
            {servico ? (
                <FormServico
                    categorias={categorias}
                    servicoInicial={servico}
                    aoSalvar={salvar}
                />
            ) : (
                <Mensagem tipo="erro">Serviço não encontrado.</Mensagem>
            )}
        </RotaProtegida>

    )
 }
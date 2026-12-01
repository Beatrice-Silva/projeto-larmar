"use client"

import { useSessao } from "@/lib/sessao";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Carregando from "@/carregando/carregando";

export default function RotaProtegida({ children }) {
    const { usuario, carregando } = useSessao()
    const router = useRouter() 
    const semPermissao = !!usuario && 
    somenteEquipe && !ehEquipe(usuario) 


    useEffect(() => {
        if (carregando) return
        if (!usuario) router.replace("/login")
        else if (semPermissao) router.replace("/")
    }, [carregando, usuario, semPermissao, router])

    if (carregando || !usuario || semPermissao)
        return <Carregando texto="Verificando login..." />
    return children

}
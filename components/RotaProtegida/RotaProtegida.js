"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useSessao, ehEquipe } from "@/lib/sessao"
import Carregando from "@/carregando/carregando"

// Envolve as páginas que só quem está logado pode ver.
// somenteEquipe: só admin e recepcionista entram; cliente volta para a lista.
export default function RotaProtegida({ children, somenteEquipe = false }) {
    const { carregando, usuario } = useSessao()
    const router = useRouter()
    const semPermissao = !!usuario && somenteEquipe && !ehEquipe(usuario)

    useEffect(() => {
        if (carregando) return
        if (!usuario) router.replace("/login")
        else if (semPermissao) router.replace("/servicos")
    }, [carregando, usuario, semPermissao, router])

    if (carregando || !usuario || semPermissao)
        return <Carregando texto="Verificando login..." />
    return children
}
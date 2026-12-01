"use client";

import { useState } from "react"
import styles from "./categorias.module.css"
import { categorias as categoriasExemplo} from "@/dados/exemplo"
import Campo from "@/components/Campo/campo";
import Botao from "@/components/Botao/botao";
import Mensagem from "@/components/Mensagem/mensagem";
import Carregando from "@/carregando/carregando";
import { useSessao, ehEquipe } from "@/lib/sessao";
import { chamarApi } from "@/lib/sessao";
 
export default function PaginaCategorias() {
    
    const { usuario } = useSessao();
    const [categorias, setCategorias] = useState([]);
    const [carregando, setCarregando] = useState(true);
    const [nome, setNome] = useState("");
    const [erro , setErro] = useState("");
    const [sucesso, setSucesso] = useState("");
    const [salvando, setSalvando] = useState(false);

    useEffect(() => {
        chamarApi("/categorias")
        .then((lista) => setCategorias(lista))
        .catch((e) => setErro(e.message))
        .finally(() => setCarregando(false));

    }, [])
        
        

    const cadastrar = async (event) => {
        event.preventDefault()
        setSucesso("")
        setErro("")
        //const nomeLimpo = nome.trim()
        
        if (nomeLimpo === "") {
            setErro("Informe o nome da categoria.")
            return
        }
        setSalvando(true)
        try{
            const nova = await chamarApi("/categorias", {
                method: "POST",
                body: { nome: nome.trim() }
            })
            setCatergorias([...categorias, nova])
            setNome("")
            setSucesso("Categoria adicionada com sucesso!")
        }catch(e){
            //ex: 409 "Categoria ja existe"
            setErro(e.message)
        } finally{
            setSalvando(false)
        }
    }

        if(carregando) return <Carregando />

        /*
        const proximoId = Math.max(0, ...categorias.map((c) => c.id)) + 1
            setCategorias([...categorias, {id : proximoId, nome: nomeLimpo}]);
            setNome("");
            setErro("");
            setSucesso("Categoria adicionada com sucesso!");
        */

    return (
        <>
        <h1>Categorias</h1>
        {categorias.length === 0 && <Mensagem>
            Nenhuma categoria cadastrada.
        </Mensagem>}
        <ul className={styles.lista}>
            {categorias.map((categoria) => (
                <li key={categoria.id} className={styles.item}>
                    {categoria.nome}
                </li>
            ))}
        </ul>

        {ehEquipe(usuario) && (
            <form className={styles.formulario}
             onSubmit={cadastrar} noValidate> 
                <h2>Nova Categoria</h2>
                <Mensagem tipo="erro">{erro}</Mensagem>
                <Mensagem tipo="sucesso">{sucesso}</Mensagem>
                
                <Campo
                    rotulo="Nome"
                    id="nome"
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                />

                <Botao type="submit" disabled={salvando}>
                    {salvando ? "Salvando..." : "Salvar"}
                </Botao>
            </form>
        )}
        {!ehEquipe(usuario) && erro && <Mensagem tipo="erro">{erro}</Mensagem>}
        </>        
    )
}
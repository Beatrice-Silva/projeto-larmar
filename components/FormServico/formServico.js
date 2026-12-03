"use client";

import { useState } from "react";
import Campo from "@/components/Campo/campo";
import Botao from "@/components/botao/botao";
import Mensagem from "../Mensagem/mensagem";
import styles from "./FormServico.module.css"

const VAZIO = {   
    nome: "",
    duracaoMin: "",
    preco: "",
    categoriaId:"",
    status: ""}

    //Form cadastrar e editar
    //Comeca vazio; recebe o servico e comeca preenchido
    //aoSalvar e da pagina
    
    export default function FormServico({
        categorias, servicoInicial = VAZIO, aoSalvar
    }) {
        const [ dados, setDados] = useState(servicoInicial)
        const [ erros, setErros] = useState({})
        const [ mensagem, setMensagem] = useState("")
        const [ salvando, setSalvando ] = useState(false)

        //
        const mudar = (event) => {
            const { name, value} = event.target
            setDados({ ...dados, [name]: value})
        }
    

    
  const validar = () => {

    const novos = {}
    const duracao = Number(dados.duracaoMin)
    
    if (dados.nome.trim() === "") 
        novos.nome = "Informe o nome do serviço."
    if (duracao < 15 || 
        duracao > 480 || duracao % 15 !== 0)
      novos.duracaoMin = "A duração deve ser múltipla de 15, entre 15 e 480 minuto."
    if (Number(dados.preco) <= 0) 
        novos.preco = "O preço deve ser maior que zero."
    if (dados.categoriaId === "") 
        novos.categoriaId = "Escolha uma categoria."
    return novos
  }

  const enviar = async (event) => {
    event.preventDefault()
    
    const novos = validar()
    setErros(novos)
    if (Object.keys(novos).length > 0) 
        return

    setSalvando(true)
    setMensagem("")
    try {
      
      await aoSalvar({
        ...dados,
        duracaoMin: 
        Number(dados.duracaoMin),
        
        preco: 
        Number(dados.preco),
        
        categoriaId: 
        Number(dados.categoriaId),
      })

    } catch (erro) {
      setMensagem(erro.message)
      setSalvando(false)
    }
    
    }   

        return (
            <form className={styles.formulario} onSubmit={enviar}
            noValidate>
                <Mensagem tipo="erro">{mensagem}</Mensagem>

            <Campo
            rotulo="Nome"
            id="nome"
            name="nome"
            value={dados.nome}
            onChange={mudar}
            erro={erros.nome}
            />

            <div className={styles.linha}>
            <Campo
            rotulo="Duração (min)"
            id="duracaoMin"
            name="duracaoMin"
            type="number"
            value={dados.duracaoMin}
            onChange={mudar}
            erro={erros.duracaoMin}
            />
            
            <Campo
            rotulo="Preco (R$)"
            id="preço"
            name="preco"
            type="number"
            step="0.01"
            value={dados.preco}
            onChange={mudar}
            erro={erros.preco}
            />
            </div>

            <Campo
            rotulo="Categoria"
            id="categoriaId"
            name="categoriaId"
            value={dados.categoriaId}
            onChange={mudar}
            erro={erros.categoriaId}
            >
                <option value="">Escolha...</option>
                {
                    categorias.map((categoria) => (
                        <option key={categoria.id}
                        value={categoria.id}>
                            {categoria.nome}
                        </option>
                    ))}
            </Campo>

            <Campo
            rotulo="Status"
            id="status"
            name="status"
            value={dados.status}
            onChange={mudar}
            erro={erros.status}
            
            >
                <option value="ativo">Ativo</option>
                <option value="iantivo">Inativo</option>
            </Campo>

            <Botao type="submit" disabled={salvando}>
                {salvando ? "Salvando..." : "Salvar"}
            </Botao>
            </form>
        )

    
    }

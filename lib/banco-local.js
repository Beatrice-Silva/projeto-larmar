
import{ 
    categorias as categoriasIniciais,
    servicos as servicosIniciais,
} from "@/dados/exemplo"

import { pegarToken } from "@/lib/sessao"

const CHAVES = {
    categorias: "banco-categorias",
    servicos: "banco-servicos",
    usuarios: "banco-usuarios"
}

function ler(chave, inicial){
    try{
        const texto = localStorage.getItem(chave)
        return texto ? JSON.parse(texto) : inicial
    }catch{
        return inicial  
    }
}

function gravar(chave, dados){
    localStorage.setItem(chave, JSON.stringify(dados))
}

function erro(status, mensagem){
    const e = new Error(mensagem)
    e.status = status
    return e
}

//"Carregando" aparece
const esperar = (ms = 300) => new Promise((resolver) => 
    setTimeout(resolver, ms))

function usuarioLogado(){
    const token = pegarToken()
    const usuario = ler(CHAVES.usuarios, []).find((u) => 
        u.token && u.token === token)
    if(!usuario) throw erro(401, "Faça login para continuar.")
    return usuario
}

export async function listarCategorias() {
    await esperar()
    return ler(CHAVES.categorias, categoriasIniciais)
}

export async function criarCategoria({nome}){
    await esperar()
    usuarioLogado()
    if(!nome || nome.trim() === "")
        throw erro(400, "O nome da categoria é obrigatório.")
    const categorias = ler(CHAVES.categorias, categoriasIniciais)
    const nova = {id: Date.now(), nome: nome.trim()}
    gravar(CHAVES.categorias, [...categorias, nova])
    return nova
}

export async function listarServicos(){
    await esperar()
    return ler(CHAVES.servicos, servicosIniciais)
}

export async function buscarServico(id){
    await esperar()
    const servico = ler(CHAVES.servicos, servicosIniciais).find(
        (s) => s.id === Number(id)
    )
    if(!servico) throw erro(404, "Serviço não encontrado.")
    return servico
}

// Valida os dados e monta o serviço no formato do banco.
//faltam criarServico, 
// editarServico e 
// excluirServico.
export function montarServico(dados){
    if(!dados.nome || dados.nome.trim() === "")
        throw erro(400, "O nome é obrigatório.")

    const duracao = Number(dados.duracaoMin)

    if(!(duracao >= 15 && duracao <= 480 && duracao % 15 === 0))
        
        throw erro(400, "A duração deve ser múltipla de 15, entre 15 e 480 minutos.")
    
    if(!(Number(dados.preco) > 0))
        throw erro(400, "O preço deve ser maior que zero.")
    
    if(!dados.categoriaId)
        throw erro(400, "A categoria é obrigatória.")
    
    const categoria = ler(CHAVES.categorias, categoriasIniciais).find(
    
        (c) => c.id === Number(dados.categoriaId)
    )
    
    if(!categoria) throw erro(400, "Categoria inválida.")
    return {
        nome: dados.nome.trim(),
        duracaoMin: duracao,
        preco: Number(dados.preco),
        status: dados.status || "ativo",
        categoriaId: categoria.id,
        categoria: categoria.nome,
    }

    
}
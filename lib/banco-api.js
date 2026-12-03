import { chamarApi } from "./api";

//categorias
export const listarCategorias = () =>
    chamarApi("/categorias")

export const criarCategoria = (dados) =>
    chamarApi("/categorias",
    { method : "POST", body : dados})

    
//servicos
export const listarServicos = () =>
    chamarApi("/servicos")

export const buscarServico = (id) =>
    chamarApi(`/servicos/${id}`)

export const criarServico = (dados) =>
    chamarApi(`/servicos/${id}`,
    { method : "POST", body : dados})
    

export const atualizarServico = (id, dados) =>
    chamarApi(`/servicos/${id}`,
    { method : "PUT", body : dados})

export const excluirServico = (id) =>
    chamarApi(`/servicos/${id}`,
    { method : "DELETE"})
    
//usuarios    
export const cadastrarUsuario = (dados) =>
    chamarApi("/auth/cadastro",
    { method : "POST", body : dados})
    
export const fazerLogin = (dados) =>
    chamarApi("/login",
    { method : "POST", body : dados})
    

    
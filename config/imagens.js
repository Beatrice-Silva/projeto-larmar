export const imagens = {
    bannerPrincipal: "/imagens/banner-principal.png",
    sobreNos: "/imagens/sobre-nos.png",
    bannerServicos: "/imagens/banner-servicos.png",
    autenticacao: "/imagens/entrar.png",
    padrao: "/imagens/servico-padrao.png",

    categorias: {
    estetica: "/imagens/categorias/estetica.png",
    culinaria: "/imagens/categorias/culinaria.png",
    gastronomia: "/imagens/categorias/gastronomia.png",
    lazer: "/imagens/categorias/lazer.png",
    entreterimentos: "/imagens/categorias/entreterimentos.png",
    passeios: "/imagens/categorias/passeios.png",
    spa: "/imagens/categorias/spa.png"
    },
};

    export function normalizar(texto) {
        return String(texto ?? "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim();
    }

    export function fotoDaCategoria(nome){
        return imagens.categorias[normalizar(nome)] ?? imagens.padrao;
    }

   const ICONES = [
  ["estet", "bi-flower2"],
  ["spa", "bi-flower2"],
  ["culin", "bi-cup-hot"],
  ["gastron", "bi-cup-hot"],
  ["lazer", "bi-sun"],
  ["entret", "bi-music-note-beamed"],
  ["passeio", "bi-compass"],
];


    export function iconeDaCategoria(nome){
        const n = normalizar(nome)
        const achou = ICONES.find(([comeco]) => n.startsWith(comeco))   
        return achou ? achou[1] : "bi-stars"
    }

        //style de fundo: foto por cima e degrade de reserva embaixo
    export function fundo(endereco) {
        const degrade = "linear-gradient(135deg, #67e8f9 0%, #0e7490 100%)";
    
    return { backgroundImage: endereco ? 
        `url("${endereco}"), ${degrade}` 
        : degrade };
    }




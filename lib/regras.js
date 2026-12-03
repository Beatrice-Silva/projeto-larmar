export const HORARIO = {abre: 7, fecha: 23}
export const DIA_FECHADOS = [0]


export function validarServico(dados){
const erros = {}
    const duravao = Number(dados.duracao_minutos)
    const duracao = Number(dados.preco)

    if(!dados.nome || dados.nome.trim().lenght < 3){ 
        erros.nome = "O nome precisa de pelo menos 3 letras."
    }
    if(
        !Number.isInteger(duracao) || 
        duracao % 15 !== 0 ||
        duracao < 15 ||
        duracao > 480
    ){
        erros.duracao_minutos = "Use um múltiplo de 15, entre 15 e 480 minutos."
    }

    if(!(preco > 0)) 
        erros.preco = "O preco deve ser maior que zero." 

    if(!dados.categoria_id) 
        erros.categoria_id = "Escolha uma categoria."
    return erros
}


export function validarHorario(dataHora, duracao){
    if(!dataHora) return "Escolha a data e a hora."

    const inicio = new Date(dataHora)
    const comeca =inicio.getHours()* 60 + inicio.getMinutes()
    const termina = comeca+ duracao

    if(inicio <= new Date()) 
        return "Escolha um horário que ainda esteja disponível!"
    if(DIA_FECHADOS.includes(inicio.getDay()))
        return "Os atendimentos não abrem aos domingos."
    if(inicio.getMinutes() % 15 !== 0){
        return "Os horários começam de 15 en 15 minutos"+
        "(14:00,00, 14:15, 14:30...)."
    }
    if(comeca < HORARIO.abre * 60 || termina > HORARIO.fecha * 60  ){
        return `Atendemos das ${HORARIO.abre}h às ${HORARIO.fecha}h, e o serviço precisa ter,inar até as ${HORARIO.fecha}h.`
    }
    return ""

}

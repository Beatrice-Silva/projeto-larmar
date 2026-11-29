// RF08: funções usadas pelo CardServico e pelo detalhe.
// 90 vira "1h30", 60 vira "1h", 45 vira "45min"
export function formatarDuracao(minutos) {
  const horas = Math.floor(minutos / 60);
  const resto = minutos % 60;
  if (horas === 0) return `${resto}min`;
  if (resto === 0) return `${horas}h`;
  return `${horas}h${String(resto).padStart(2, "0")}`;
}

// Number() porque a API pode devolver o preço como texto ("180.00")
export function formatarPreco(valor) {
  return Number(valor).toLocaleString("pt-BR", 
    { style: "currency", currency: "BRL" });
}

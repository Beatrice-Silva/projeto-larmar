import { pegarToken } from "@/lib/sessao";


// NEXT_PUBLIC_API_URL=http://localhost:3333/api
const URL_API = process.env.NEXT_PUBLIC_API_URL;

// chamarApi("/servicos")                                   → GET
// chamarApi("/servicos",
// { method: "POST", body: dados })  → POST com o token
export async function chamarApi(caminho, opcoes = {}) {
  const token = pegarToken();

  let resposta 
  try {
    resposta = await fetch(URL_API + caminho, {
      method: opcoes.method || "GET",
      headers: {
        "Content-Type": "application/json",
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: opcoes.body ? JSON.stringify(opcoes.body) : undefined,
    });
  } catch {
    // API desligada, sem internet ou CORS bloqueado: o fetch nem recebe resposta
    throw new Error("Não foi possível conectar ao servidor. Tente de novo.");
  }

  if (resposta.status === 204)
    return null; // excluiu: não tem corpo

  const dados = await resposta.json().catch(() => ({}));
  if (!resposta.ok) {
    // 400, 401, 404, 409...: a API responde { erro: "...", detalhes: ["...", ...] }
    // detalhes (quando existe) diz o que está errado em cada campo
    const detalhes = Array.isArray(dados.detalhes) ? dados.detalhes.join(". ") + "." : "";
    throw new Error(detalhes || dados.erro || "Algo deu errado. Tente de novo.");
  }
  return dados;
}

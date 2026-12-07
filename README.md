# Resort LarMar - Front-end
### Agendamento de Serviços

Site com o catálogo de serviços do resort. Qualquer pessoa vê os serviços,
os preços e a duração, filtrado por categoria e ordena por preço ou duração.
Quem está logado como administrador ou recepcionista cadastra, edita e exclui serviços e cadastra categorias novas, mas não as exclui devido a regra de chave primária no banco de dados.

Projeto final do curso, tema Agendamento de Serviços.

## Tecnologias

- Next.js 16 com App Router, JavaScript
- Bootstrap + CSS Modules, um componente por pasta
- Fetch com `chamarApi` em `lib/api`
- Sessão com token JWT salvo no `localStorage` em `lib/sessao`

## Links publicados

- Front: https://projeto-larmar.vercel.app
- Back: https://projeto-larmar-backend.onrender.com

## Como rodar no computador

Precisa do Node.js instalado.

```bash
# entra na pasta do front
cd frontend

# instala as dependências
npm i

# cria o arquivo de variáveis
# copia o .env.example para .env.local e ajusta se precisar
cp .env.example .env.local

# roda em modo desenvolvimento
npm run dev

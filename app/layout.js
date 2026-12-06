import { Suspense } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./globals.css";
import Cabecalho from "@/components/Cabecalho/cabecalho";
import Rodape from "@/components/Rodape/Rodape";
import Carregando from "@/carregando/carregando";

export const metadata = {
  title: "Resort LarMar",
  description: "Conheça e escolha os serviços do resort: spa, gastronomia, lazer e passeios.",
};

// O layout envolve TODAS as páginas: Cabecalho no topo, Rodape no fim
// e children é a página da rota atual.
// Suspense: o Next precisa dele porque as páginas leem a URL (useParams, usePathname).
export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body className="d-flex flex-column min-vh-100">
        <Suspense fallback={<Carregando />}>
          <Cabecalho />
          <main className="flex-grow-1">{children}</main>
          <Rodape />
        </Suspense>
      </body>
    </html>
  );
}

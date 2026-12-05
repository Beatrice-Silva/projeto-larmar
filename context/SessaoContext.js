/*"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Mensagem from "@/components/Mensagem/mensagem";
import styles from "./SessaoContext.module.css";

//import RotaProtegida from "@/RotaProtegida/RotaProtegida";
//import RotaProtegida from "@/components/Mensagem/rotaProtegida";


export default function RotaProtegida({ children }) {
  const router = useRouter();
  const { usuario, carregando } = useSessao();

  useEffect(() => {
    if (!carregando && !usuario) router.replace("/login");
  }, [carregando, usuario, router]);

  if (carregando) return  
  <Mensagem>Carregando sessão...</Mensagem>;
  if (!usuario) 
    return null;

  return <div className={styles.conteudo}>{children}</div>;

}
*/
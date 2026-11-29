import CardServico from "@/components/CardServico/CardServico";
import Mensagem from "../Mensagem/mensagem";

import styles from "./ListaServicos.module.css"

export default function ListaServicos({ servicos }){
    if(servicos.length === 0){
        return <Mensagem>Nenhum Serviço encontrado.</Mensagem>
    }

    return (
        <ul className={styles.grade}>
            {servicos.map((servico) => (
                <CardServico  key={servico.id} 
                servico={servico} />
            ))}
        </ul>
    )

}
"use client"

import { useParams, useRouter } from "next/navigation";
import FormServico from "@/components/FormServico/FormServico";
import RotaProtegida from "@/components/Mensagem/RotaProtegida";
import Mensagem from "@/components/Mensagem/mensagem";
//import { servicos, categorias } from "@/dados/exemplo"; 
import Carregando from "@/carregando/carregando";  
import { chamarApi } from "@/lib/api";

export default function EditarServico() {
     const { id } = useParams();
    const router = useRouter();
    const [servico, setServico] = useState(null);
    const [categorias, setCategorias] = useState([]);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState("");

    useEffect(() => {
        Promise.all([chamarApi(`/servicos/${id}`), chamarApi("/categorias")])
            .then(([dadosServico, listaCategorias]) => {
                setServico(dadosServico);
                setCategorias(listaCategorias);
            })
            .catch((e) => setErro(e.message))
            .finally(() => setCarregando(false));
    }, [id]);

    const salvar = async (dados) => {
        // manda só os campos que o formulário edita
        const { nome, duracaoMin, preco, status, categoriaId } = dados;
        await chamarApi(`/servicos/${id}`, {
            method: "PUT",
            body: { nome, duracaoMin, preco, status, categoriaId },
        });
        router.push(`/servicos/${id}`);
    }

    return (
        <RotaProtegida somenteEquipe>
            <h1>Editar Serviço</h1>
            {carregando && <Carregando />}
            {!carregando && erro && <Mensagem tipo="erro">{erro}</Mensagem>}
            {!carregando && servico && (
                <FormServico
                    categorias={categorias}
                    servicoInicial={servico}
                    aoSalvar={salvar}
                />
            )}
        </RotaProtegida>
    )
}
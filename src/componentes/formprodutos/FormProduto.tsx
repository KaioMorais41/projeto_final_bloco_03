import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { buscar, cadastrar, atualizar } from "../../services/Service";

interface Produto {
  id?: number;
  nome: string;
  descricao: string;
  ativo: boolean;
}

export default function FormProduto() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [produto, setProduto] = useState<Produto>({
    id: 0,
    nome: "",
    descricao: "",
    ativo: true,
  });

  async function buscarProdutoPorId() {
    if (id) {
      const resposta = await buscar(`/produtos/${id}`, {});
      setProduto(resposta);
    }
  }

  useEffect(() => {
    buscarProdutoPorId();
  }, [id]);

  function atualizarEstado(e: ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;

    setProduto({
      ...produto,
      [name]: value,
    });
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();

    if (id) {
      await atualizar(`/produtos/${id}`, produto, {});
    } else {
      await cadastrar("/produtos", produto, {});
    }

    navigate("/produtos");
  }

  return (
    <div className="flex justify-center mt-20">
      <form
        onSubmit={onSubmit}
        className="flex flex-col gap-4 w-96 p-6 border rounded"
      >
        <h1 className="text-xl font-bold">
          {id ? "Editar Produto" : "Cadastrar Produto"}
        </h1>

        <input
          type="text"
          name="nome"
          placeholder="Nome"
          value={produto.nome}
          onChange={atualizarEstado}
          className="border p-2"
        />

        <input
          type="text"
          name="descricao"
          placeholder="Descrição"
          value={produto.descricao}
          onChange={atualizarEstado}
          className="border p-2"
        />

        <button
          type="submit"
          className="rounded-xl
                bg-gradient-to-r
                from-cyan-500
                to-violet-500
                text-white
                font-semibold
                py-3
                px-6
                shadow-lg
                hover:scale-105
                transition-all
                duration-300"
        >
          Salvar
        </button>
      </form>
    </div>
  );
}
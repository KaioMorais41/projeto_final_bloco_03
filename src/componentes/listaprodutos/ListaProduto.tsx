import { useEffect, useState } from "react";
import { buscar, deletar } from "../../services/Service";
import { Link } from "react-router-dom";
import DeleteProduto from "../deleteprodutos/DeleteProduto";

interface Produto {
  id: number;
  nome: string;
  descricao: string;
  ativo: boolean;
}

export default function ListaProduto() {
  const [produtos, setProdutos] = useState<Produto[]>([]);

  async function buscarProdutos() {
    const resposta = await buscar("/produtos", {});
    setProdutos(resposta);
  }

  useEffect(() => {
    buscarProdutos();
  }, []);

  function recarregar() {
    buscarProdutos();
  }

  return (
    <div className="p-6">

      <div className="flex justify-between items-center mb-4">
        <h1 className="rounded-xl
                bg-gradient-to-r
                from-cyan-800
                to-violet-800
                text-white
                font-semibold
                py-3
                px-6
                shadow-lg
                hover:scale-105
                transition-all
                duration-300">Lista de Produtos</h1>

        <Link
          to="/produtos/novo"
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
          Novo Produto
        </Link>
      </div>

      {/* LISTA */}
      <div className="grid gap-4">
        {produtos.map((produto) => (
          <div
            key={produto.id}
            className="border p-4 rounded flex justify-between items-center"
          >
            <div>
              <h2 className="rounded-xl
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
                duration-300
                italic">{produto.nome}</h2>
              <p className="font-semibold
                py-3
                px-6
                shadow-lg
                hover:scale-105
                transition-all
                duration-300
                italic
                flex
                mt-2">{produto.descricao}</p>

              <span className=" text-gray-500 font-semibold
                py-3
                px-6
                shadow-lg
                hover:scale-105
                transition-all
                duration-300
                italic
                flex
                mt-2">
                {produto.ativo ? "Ativo" : "Inativo"}
              </span>
            </div>

            {/* AÇÕES */}
            <div className="flex gap-2">
              <Link
                to={`/produtos/editar/${produto.id}`}
                className="rounded-xl
                bg-gradient-to-r
                from-cyan-700
                to-violet-800
                text-white
                font-semibold
                py-3
                px-6
                shadow-lg
                hover:scale-105
                transition-all
                duration-300"
              >
                Editar
              </Link>

              <DeleteProduto
                id={produto.id}
                onDelete={recarregar}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
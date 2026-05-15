import { deletar } from "../../services/Service";

interface DeleteProdutoProps {
  id: number;
  onDelete: () => void;
  token?: string;
}

export default function DeleteProduto({ id, onDelete, token }: DeleteProdutoProps) {

  async function handleDelete() {
    const confirmar = window.confirm("Deseja realmente excluir este produto?");

    if (!confirmar) return;

    await deletar(`/produtos/${id}`, {
      headers: {
        Authorization: token,
      },
    });

    onDelete();
  }

  return (
    <button
      onClick={handleDelete}
      className="rounded-xl
                bg-gradient-to-r
                bg-red-500
                text-white
                font-semibold
                py-3
                px-6
                shadow-lg
                hover:scale-105
                transition-all
                duration-300"
    >
      Excluir
    </button>
  );
}
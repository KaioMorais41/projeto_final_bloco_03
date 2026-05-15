interface ModalProdutoProps {
  titulo: string;
  mensagem: string;
  onConfirmar: () => void;
  onCancelar: () => void;
  mostrar: boolean;
}

export default function ModalProduto({
  titulo,
  mensagem,
  onConfirmar,
  onCancelar,
  mostrar,
}: ModalProdutoProps) {
  if (!mostrar) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
      <div className="bg-white p-6 rounded w-96 shadow-lg">

        <h2 className="text-xl font-bold mb-2">
          {titulo}
        </h2>

        <p className="mb-4">
          {mensagem}
        </p>

        <div className="flex justify-end gap-2">
          <button
            onClick={onCancelar}
            className="px-4 py-2 bg-gray-400 text-white rounded"
          >
            Cancelar
          </button>

          <button
            onClick={onConfirmar}
            className="px-4 py-2 bg-red-500 text-white rounded"
          >
            Confirmar
          </button>
        </div>

      </div>
    </div>
  );
}
import type Produto from "../../models/Produto";


interface CardCategoriasProps {
  produto: Produto;
}

function CardCategorias({ produto }: CardCategoriasProps) {
  return (
    <div className="border flex flex-col rounded-2xl overflow-hidden justify-between m-6">

      <header className="rounded-xl bg-gradient-to-r from-cyan-600 bg-indigo-600 text-white font-semibold py-3 px-8 
        shadow-lg hover:scale-105 transition-all duration-300 italic">
        
        {produto.nome}
      </header>

      <p className="p-8 text-2xl bg-slate-100 h-full italic">
        {produto.descricao}
      </p>

    </div>
  );
}

export default CardCategorias;
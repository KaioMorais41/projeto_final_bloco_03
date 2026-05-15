import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div className="w-full bg-indigo-600 text-white py-4">
      <div className="container mx-auto flex justify-between items-center px-4">

        <Link to="/" className="text-2xl font-bold">
          Farmácia
        </Link>

        <div className="flex gap-4">
          <Link to="/" className=" rounded-xl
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
                duration-300">
            Home
          </Link>

          <Link to="/produtos" className="rounded-xl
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
                duration-300">
            Produtos
          </Link>

          <Link to="/categorias" className="rounded-xl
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
                duration-300">
            Categorias
          </Link>
        </div>

      </div>
    </div>
  );
}

export default Navbar;
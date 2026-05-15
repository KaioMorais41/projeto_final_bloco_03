import { BrowserRouter, Routes, Route } from "react-router-dom";
import Footer from "./componentes/footer/Footer";
import Navbar from "./componentes/navbar/Navbar";
import Home from "./pages/home/Home";
import ListaProduto from "./componentes/listaprodutos/ListaProduto";
import FormProduto from "./componentes/formprodutos/FormProduto";


function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col justify-between">

        <div>
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/home" element={<Home/>} />
            <Route path="/produtos" element={<ListaProduto/>} />
            <Route path="/produtos/novo" element={<FormProduto/>} />
            <Route path="/produtos/editar/:id" element={<FormProduto/>} />            
          </Routes>
        </div>

        <Footer />
        
      </div>
    </BrowserRouter>
  );
}

export default App;
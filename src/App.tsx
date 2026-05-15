import { BrowserRouter, Routes, Route } from "react-router-dom";
import Footer from "./componentes/footer/Footer";
import Navbar from "./componentes/navbar/Navbar";
import Home from "./pages/home/Home";


function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col justify-between">

        <div>
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/home" element={<Home/>} />
          </Routes>
        </div>

        <Footer />
        
      </div>
    </BrowserRouter>
  );
}

export default App;
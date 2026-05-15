import { BrowserRouter } from "react-router-dom";
import Footer from "./componentes/footer/Footer";
import Navbar from "./componentes/navbar/Navbar";
import Home from "./pages/home/Home";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col justify-between">
        <div>
          <Navbar />
          <Home />
        </div>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
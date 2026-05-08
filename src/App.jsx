import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Inicio from "./pages/Inicio";
import Pedido from "./pages/Pedido";
import Producto from "./pages/Producto";
import Cliente from "./pages/Cliente";

function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/pedido" element={<Pedido />} />
        <Route path="/producto" element={<Producto />} />
        <Route path="/cliente" element={<Cliente />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
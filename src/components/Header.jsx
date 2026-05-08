import { Link } from "react-router-dom";
import "../styles/Header.css";

export default function Header() {
  return (
    <header className="header">
      <nav className="nav">
        <div className="contenedortitulo">
          <span className="titulo">👗 Fashion Flow</span>
        </div>

        <ul className="enlaces">
          <li><Link to="/">Inicio</Link></li>
          <li><Link to="/pedido">Pedido</Link></li>
          <li><Link to="/producto">Producto</Link></li>
          <li><Link to="/cliente">Cliente</Link></li>
        </ul>

        <button className="comprar">Comprar</button>
      </nav>
    </header>
  );
}
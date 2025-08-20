import { useState } from "react";
import "./App.css";

export default function App() {
  const [menuAberto, setMenuAberto] = useState(false);

  return (
    <nav className={`menu${menuAberto ? " menu-aberto" : ""}`}>
      <div
  className="menu-hamburguer"
  onClick={() => setMenuAberto(!menuAberto)}
  aria-label={menuAberto ? "Fechar menu" : "Abrir menu"}
>
  <img
    src={
      menuAberto
        ? "https://cdn-icons-png.flaticon.com/512/1828/1828778.png" // ícone de fechar
        : "https://cdn-icons-png.flaticon.com/512/1828/1828859.png" // ícone de menu
    }
    alt={menuAberto ? "Fechar menu" : "Abrir menu"}
  />
</div>
      <ul>
        <li>Início</li>
        <li>Serviços</li>
        <li>Contato</li>
      </ul>
    </nav>
  );
}

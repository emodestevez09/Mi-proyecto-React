import { Link, Outlet } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import "../App.css";
import logo from '../assets/logo.png'; 

function Layout() {
   const { theme, toggleTheme } = useTheme();
  return (
    <div className="app">
      <header className="header">
        <div className="header-left">
          <img src={logo} alt="Logo EDCOIN" className="logo" />
          <span className="title">EDCOIN</span>
        </div>
        <div className="header-right">
          <Link to="/" className="nav-button">Inicio</Link>
          <Link to="/servicios" className="nav-button">Servicios</Link>
          <Link to="/contacto" className="nav-button">Contacto</Link>
          <button onClick={toggleTheme} className="nav-button">
        Tema: {theme === "light" ? "🌞" : "🌙"}
        </button> 
        </div>
      </header>

      <div className="content">
        <Outlet />
      </div>
    </div>
  );
}

export default Layout;

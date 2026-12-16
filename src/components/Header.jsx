import "./Header.css"
import Main from "./main/Main"
import { Link } from "react-router";

const Header = () => {

  return (
    <header>
      <nav className="navbar_container">
        <p className="navbar__logo">Sebastian Arias</p>
        <ul className="navbar__menu">
          <li><a href = "#">Inicio</a></li>
          <li><a href = "#about">Sobre mi</a></li>
          <li><a href = "#proyect"> Proyectos</a></li>
          <li><a href = "#experticie">Experticia</a></li>
          <li><a href = "#contact">Contacto</a></li>

          <Link to="/login">Ingresar</Link>
          <Link to="/register">Registrar</Link>

        </ul>
      </nav>
      <Main/>
    </header>
  );
};
export default Header;

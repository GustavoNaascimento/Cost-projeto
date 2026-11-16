import { NavLink } from "react-router"
import Logo from '../assets/logo.png';

function Navegation() {
  return (
    <header>
      <div id="logo"><img src={Logo} alt="Logo" /></div>
      <nav>
        <ul>
          <li><NavLink to="/">Home</NavLink></li>
          <li><NavLink to="/newproject">Projetos</NavLink></li>
          <li><NavLink to="/company">Empresa</NavLink></li>
          <li><NavLink to="/contact">Contato</NavLink></li>
        </ul>
      </nav>
    </header>
  )
}

export default Navegation
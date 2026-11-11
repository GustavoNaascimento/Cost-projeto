import { NavLink } from "react-router"

function Navegation() {
  return (
    <header>
      <nav>
        <ul>
          <li><NavLink to="/">Home</NavLink></li>
          <li><NavLink to="/company">Empresa</NavLink></li>
          <li><NavLink to="/newproject">Novo Projeto</NavLink></li>
          <li><NavLink to="/contact">Contato</NavLink></li>
        </ul>
      </nav>
    </header>
  )
}

export default Navegation
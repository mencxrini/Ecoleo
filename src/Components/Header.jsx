import { Link, useLocation } from 'react-router-dom'

function Header() {
  const location = useLocation()

  return (
    <div className="header">
      <h1>Economiza+</h1>
      <p>Controle seu dinheiro</p>
      <nav className="nav">
        <Link 
          to="/" 
          className={location.pathname === '/' ? 'nav-link ativo' : 'nav-link'}
        >
          Dashboard
        </Link>
        <Link 
          to="/gastos-fixos" 
          className={location.pathname === '/gastos-fixos' ? 'nav-link ativo' : 'nav-link'}
        >
          Gastos Fixos
        </Link>
      </nav>
    </div>
  )
}

export default Header
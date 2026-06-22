// code/ch19/src/components/Navbar.jsx
import { NavLink } from 'react-router-dom'
import { useFavoritesContext } from '../context/FavoritesContext.jsx'

export default function Navbar() {
  const { favorites } = useFavoritesContext()

  return (
    <nav className="navbar">
      <span className="brand">MovieFinder</span>
      <NavLink to="/">검색</NavLink>
      <NavLink to="/favorites">
        즐겨찾기
        {favorites.length > 0 && (
          <span className="badge">{favorites.length}</span>
        )}
      </NavLink>
    </nav>
  )
}

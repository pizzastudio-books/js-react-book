// code/ch18/src/pages/Favorites.jsx
import { Link } from 'react-router-dom'
import MovieGrid from '../components/MovieGrid.jsx'
import { useFavoritesContext } from '../context/FavoritesContext.jsx'

export default function Favorites() {
  const { favorites } = useFavoritesContext()

  return (
    <div className="container">
      <h1>내 즐겨찾기</h1>
      {favorites.length === 0 ? (
        <div className="state-box">
          <p className="muted">아직 즐겨찾기한 영화가 없습니다.</p>
          <Link to="/" className="primary-link">영화 검색하러 가기 →</Link>
        </div>
      ) : (
        <>
          <p className="muted">{favorites.length}편을 저장했습니다.</p>
          <MovieGrid movies={favorites} />
        </>
      )}
    </div>
  )
}

// code/ch18/solution/Favorites.jsx
// 연습문제 2 해답: 즐겨찾기를 제목순으로 정렬해 보여 줍니다.
import { Link } from 'react-router-dom'
import MovieGrid from '../src/components/MovieGrid.jsx'
import { useFavoritesContext } from '../src/context/FavoritesContext.jsx'

export default function Favorites() {
  const { favorites } = useFavoritesContext()

  // 원본을 그대로 두고, 복사본을 만들어 정렬합니다.
  const sorted = [...favorites].sort((a, b) =>
    a.Title.localeCompare(b.Title)
  )

  return (
    <div className="container">
      <h1>내 즐겨찾기</h1>
      {sorted.length === 0 ? (
        <div className="state-box">
          <p className="muted">아직 즐겨찾기한 영화가 없습니다.</p>
          <Link to="/" className="primary-link">영화 검색하러 가기 →</Link>
        </div>
      ) : (
        <>
          <p className="muted">{sorted.length}편을 저장했습니다. (제목순)</p>
          <MovieGrid movies={sorted} />
        </>
      )}
    </div>
  )
}

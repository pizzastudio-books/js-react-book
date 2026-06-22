// code/ch18/src/components/MovieCard.jsx
import { Link } from 'react-router-dom'
import { useFavoritesContext } from '../context/FavoritesContext.jsx'

export default function MovieCard({ movie }) {
  const { isFavorite, toggle } = useFavoritesContext()
  const liked = isFavorite(movie.imdbID)
  const hasPoster = movie.Poster && movie.Poster !== 'N/A'

  function handleHeart(e) {
    e.preventDefault() // 카드가 링크라서, 상세 화면으로 넘어가는 것을 막습니다.
    e.stopPropagation() // 클릭이 카드로 번지는 것도 막습니다.
    toggle({
      imdbID: movie.imdbID,
      Title: movie.Title,
      Year: movie.Year,
      Poster: movie.Poster,
    })
  }

  return (
    <Link to={`/movie/${movie.imdbID}`} className="movie-card">
      <div className="poster">
        {hasPoster ? (
          <img src={movie.Poster} alt={`${movie.Title} 포스터`} />
        ) : (
          <div className="poster-empty">포스터 없음</div>
        )}
        <button
          className={`heart ${liked ? 'on' : ''}`}
          onClick={handleHeart}
          aria-label={liked ? '즐겨찾기 해제' : '즐겨찾기 추가'}
        >
          {liked ? '해제' : '추가'}
        </button>
      </div>
      <div className="movie-info">
        <h3>{movie.Title}</h3>
        <p className="muted">{movie.Year}</p>
      </div>
    </Link>
  )
}

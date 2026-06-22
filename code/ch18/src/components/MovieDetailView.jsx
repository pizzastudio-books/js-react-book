// code/ch18/src/components/MovieDetailView.jsx
import { Link } from 'react-router-dom'

export default function MovieDetailView({ movie, isFavorite, toggle }) {
  const liked = isFavorite(movie.imdbID)
  const hasPoster = movie.Poster && movie.Poster !== 'N/A'

  function handleToggle() {
    toggle({
      imdbID: movie.imdbID,
      Title: movie.Title,
      Year: movie.Year,
      Poster: movie.Poster,
    })
  }

  return (
    <div className="container">
      <Link to="/" className="back-link">← 검색으로 돌아가기</Link>
      <div className="detail">
        <div className="detail-poster">
          {hasPoster ? (
            <img src={movie.Poster} alt={`${movie.Title} 포스터`} />
          ) : (
            <div className="poster-empty big">포스터 없음</div>
          )}
        </div>
        <div className="detail-body">
          <h1>{movie.Title}</h1>
          <p className="muted">
            {movie.Year}
            {movie.Genre ? ` · ${movie.Genre}` : ''}
            {movie.Director ? ` · 감독 ${movie.Director}` : ''}
          </p>
          {movie.imdbRating && movie.imdbRating !== 'N/A' && (
            <p className="rating">평점 {movie.imdbRating} / 10</p>
          )}
          <p className="plot">{movie.Plot || '줄거리 정보가 없습니다.'}</p>
          <button className={liked ? 'primary' : ''} onClick={handleToggle}>
            {liked ? '즐겨찾기 해제' : '즐겨찾기 추가'}
          </button>
        </div>
      </div>
    </div>
  )
}

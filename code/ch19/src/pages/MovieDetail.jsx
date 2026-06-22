// code/ch19/src/pages/MovieDetail.jsx
import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import Loading from '../components/Loading.jsx'
import ErrorMessage from '../components/ErrorMessage.jsx'
import MovieDetailView from '../components/MovieDetailView.jsx'
import { getMovieDetail } from '../api/movies.js'
import { useFavoritesContext } from '../context/FavoritesContext.jsx'

export default function MovieDetail() {
  const { id } = useParams() // 주소의 :id 자리에 있는 값을 꺼냅니다.
  const { isFavorite, toggle } = useFavoritesContext()

  const [movie, setMovie] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let alive = true // 화면을 떠난 뒤 늦게 도착한 응답을 무시하기 위한 깃발.

    async function load() {
      setLoading(true)
      setError('')
      try {
        const data = await getMovieDetail(id)
        if (alive) setMovie(data)
      } catch (err) {
        if (alive) setError(err.message)
      } finally {
        if (alive) setLoading(false)
      }
    }

    load()
    return () => {
      alive = false
    }
  }, [id])

  if (loading) return <div className="container"><Loading /></div>
  if (error) {
    return (
      <div className="container">
        <ErrorMessage message={error} />
        <Link to="/" className="back-link">← 검색으로 돌아가기</Link>
      </div>
    )
  }
  if (!movie) return null

  return <MovieDetailView movie={movie} isFavorite={isFavorite} toggle={toggle} />
}

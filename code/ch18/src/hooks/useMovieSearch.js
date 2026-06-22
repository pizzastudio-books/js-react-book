// code/ch18/src/hooks/useMovieSearch.js
// 검색에 필요한 값(검색어·결과·로딩·에러)을 한 덩어리로 묶은 커스텀 훅입니다.
import { useState } from 'react'
import { searchMovies } from '../api/movies.js'

export function useMovieSearch() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [searched, setSearched] = useState(false)

  async function search(keyword) {
    const trimmed = keyword.trim()
    if (!trimmed) {
      // 빈 입력이면 초기 상태로 되돌립니다.
      setResults([])
      setError('')
      setSearched(false)
      return
    }

    setLoading(true)
    setError('')
    setSearched(true)
    try {
      const data = await searchMovies(trimmed)
      setResults(data)
    } catch (err) {
      setResults([])
      setError(err.message || '검색 중 문제가 발생했습니다.')
    } finally {
      // 성공이든 실패든 로딩 표시는 꼭 끕니다.
      setLoading(false)
    }
  }

  return { query, setQuery, results, loading, error, searched, search }
}

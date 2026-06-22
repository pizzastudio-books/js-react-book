// code/ch18/src/pages/Home.jsx
import SearchBar from '../components/SearchBar.jsx'
import MovieGrid from '../components/MovieGrid.jsx'
import Loading from '../components/Loading.jsx'
import ErrorMessage from '../components/ErrorMessage.jsx'
import { useMovieSearch } from '../hooks/useMovieSearch.js'
import { usingRealApi } from '../api/movies.js'

export default function Home() {
  const { query, setQuery, results, loading, error, searched, search } =
    useMovieSearch()

  // 화면의 세 가지 모습(로딩·에러·결과)을 위에서부터 차례로 가립니다.
  function renderResults() {
    if (loading) return <Loading text="영화를 검색하는 중..." />
    if (error) {
      return <ErrorMessage message={error} onRetry={() => search(query)} />
    }
    if (!searched) {
      return <p className="muted center">검색어를 입력해 영화를 찾아보세요.</p>
    }
    return (
      <MovieGrid
        movies={results}
        emptyText="검색 결과가 없습니다. 다른 제목으로 찾아보세요."
      />
    )
  }

  return (
    <div className="container">
      <h1>영화 검색</h1>
      {!usingRealApi && (
        <p className="notice">
          현재 <b>샘플(mock) 데이터</b>로 동작 중입니다. 진짜 검색을 쓰려면 OMDb API 키를
          <code> .env </code>에 넣어 주세요. (예: 인셉션, 코코, 기생충)
        </p>
      )}
      <SearchBar value={query} onChange={setQuery} onSearch={search} />
      {renderResults()}
    </div>
  )
}

// code/ch18/src/api/movies.js
// 영화 데이터를 어디서 가져올지 한곳에 모은 파일입니다.
// 화면 컴포넌트는 이 파일의 함수만 부르고, 데이터 출처는 신경 쓰지 않습니다.
import { searchMockMovies, findMockMovie } from '../data/mockMovies.js'

const API_KEY = import.meta.env.VITE_OMDB_KEY
const BASE_URL = 'https://www.omdbapi.com/'

// 진짜 키가 들어 있는지 확인합니다.
function hasRealKey() {
  return Boolean(API_KEY) && API_KEY !== '발급받은키를여기에'
}

// 로딩 화면을 보여 주려고 일부러 잠깐 기다립니다.
function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export async function searchMovies(query) {
  const keyword = query.trim()
  if (!keyword) return [] // 빈 검색어면 빈 목록

  if (!hasRealKey()) {
    await delay(400)
    return searchMockMovies(keyword) // 키가 없으면 mock 에서 찾기
  }

  const url = `${BASE_URL}?apikey=${API_KEY}&s=${encodeURIComponent(keyword)}`
  const res = await fetch(url)
  if (!res.ok) {
    throw new Error('네트워크 응답이 올바르지 않습니다.')
  }
  const data = await res.json()

  if (data.Response === 'False') {
    // "결과 없음"은 오류가 아니라 빈 목록으로 처리합니다.
    if (data.Error === 'Movie not found!') return []
    throw new Error(data.Error || '검색 중 문제가 발생했습니다.')
  }
  return data.Search
}

export async function getMovieDetail(id) {
  if (!hasRealKey()) {
    await delay(300)
    const movie = findMockMovie(id)
    if (!movie) throw new Error('영화를 찾을 수 없습니다.')
    return movie
  }

  const url = `${BASE_URL}?apikey=${API_KEY}&i=${encodeURIComponent(id)}&plot=full`
  const res = await fetch(url)
  if (!res.ok) {
    throw new Error('네트워크 응답이 올바르지 않습니다.')
  }
  const data = await res.json()
  if (data.Response === 'False') {
    throw new Error(data.Error || '영화를 찾을 수 없습니다.')
  }
  return data
}

// 지금 진짜 API 로 동작하는지(화면 안내 배너 표시에 씀).
export const usingRealApi = hasRealKey()

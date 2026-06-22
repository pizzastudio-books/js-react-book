import {
  searchMockMovies,
  findMockMovie,
} from '../data/mockMovies.js'

// 환경 변수에서 OMDb 키를 읽습니다. Vite에서는 process.env가 아니라
// import.meta.env로 읽고, 이름은 VITE_ 로 시작해야 화면에서 읽힙니다.
const API_KEY = import.meta.env.VITE_OMDB_KEY
const BASE_URL = 'https://www.omdbapi.com/'

// 진짜 키가 있는지 확인합니다. 키가 없거나 예시 값 그대로면 false입니다.
function hasRealKey() {
  return Boolean(API_KEY) && API_KEY !== '발급받은키를여기에'
}

// mock 데이터를 쓸 때 로딩이 보이도록 잠깐 멈췄다 갑니다.
function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export async function searchMovies(query) {
  const keyword = query.trim()
  if (!keyword) return []

  // 키가 없으면 미리 준비한 mock 데이터에서 찾아 돌려줍니다.
  if (!hasRealKey()) {
    await delay(400)
    return searchMockMovies(keyword)
  }

  // 키가 있으면 진짜 OMDb에서 받아 옵니다.
  const url = `${BASE_URL}?apikey=${API_KEY}&s=${encodeURIComponent(keyword)}`
  const res = await fetch(url)
  if (!res.ok) {
    throw new Error('네트워크 응답이 올바르지 않습니다.')
  }
  const data = await res.json()

  if (data.Response === 'False') {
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

// 화면에서 mock 안내를 보여 줄지 정할 때 씁니다.
export const usingRealApi = hasRealKey()

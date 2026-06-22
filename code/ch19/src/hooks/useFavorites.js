// code/ch19/src/hooks/useFavorites.js
// 즐겨찾기 목록을 다루고, 바뀔 때마다 localStorage 에 저장하는 커스텀 훅입니다.
import { useState, useEffect } from 'react'

const STORAGE_KEY = 'ch18-favorites'

// localStorage 에 저장된 즐겨찾기를 읽어 옵니다. 없거나 깨졌으면 빈 배열.
function readFromStorage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : []
  } catch {
    return []
  }
}

export function useFavorites() {
  const [favorites, setFavorites] = useState(readFromStorage)

  // favorites 가 바뀔 때마다 localStorage 에 다시 적어 둡니다.
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites))
  }, [favorites])

  function isFavorite(id) {
    return favorites.some((movie) => movie.imdbID === id)
  }

  function add(movie) {
    setFavorites((prev) => {
      if (prev.some((m) => m.imdbID === movie.imdbID)) return prev
      return [...prev, movie] // 원본을 건드리지 않고 새 배열을 만듭니다.
    })
  }

  function remove(id) {
    setFavorites((prev) => prev.filter((movie) => movie.imdbID !== id))
  }

  function toggle(movie) {
    if (isFavorite(movie.imdbID)) {
      remove(movie.imdbID)
    } else {
      add(movie)
    }
  }

  return { favorites, isFavorite, add, remove, toggle }
}

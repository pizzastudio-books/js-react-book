// code/ch19/src/context/FavoritesContext.jsx
// 즐겨찾기 값을 모든 화면이 함께 꺼내 쓰도록 Context 로 공유합니다.
import { createContext, useContext } from 'react'
import { useFavorites } from '../hooks/useFavorites.js'

const FavoritesContext = createContext(null)

export function FavoritesProvider({ children }) {
  const favorites = useFavorites()
  return (
    <FavoritesContext.Provider value={favorites}>
      {children}
    </FavoritesContext.Provider>
  )
}

// 어느 컴포넌트에서든 이 함수로 즐겨찾기 값을 꺼내 씁니다.
export function useFavoritesContext() {
  const ctx = useContext(FavoritesContext)
  if (!ctx) {
    throw new Error('useFavoritesContext 는 FavoritesProvider 안에서만 쓸 수 있습니다.')
  }
  return ctx
}

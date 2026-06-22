import { useState, useEffect } from 'react'
import { getPosts, createPost, updatePost, deletePost } from '../api/posts'

// 목록·로딩·에러와 추가·수정·삭제를 한곳에 모은 커스텀 훅
export function usePosts() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // 화면이 처음 나타날 때 한 번 글 목록을 불러온다
  useEffect(() => {
    async function load() {
      try {
        setLoading(true)
        setError(null)
        const data = await getPosts()
        setPosts(data)
      } catch (err) {
        setError(err.message) // 실패하면 화면에 보여 줄 메시지를 담는다
      } finally {
        setLoading(false) // 성공이든 실패든 로딩 표시는 끝낸다
      }
    }
    load()
  }, [])

  // 추가: 서버에 보낸 뒤, 화면 목록 끝에 새 글을 붙인다
  async function add(post) {
    setError(null)
    const created = await createPost(post)
    // 가짜 서버는 늘 id를 101로 주므로 화면에서 겹치지 않게 고유 id를 만든다
    const newPost = { ...created, id: Date.now() }
    setPosts((prev) => [...prev, newPost])
  }

  // 수정: 같은 id인 글만 새 값으로 바꾼다
  async function edit(id, post) {
    setError(null)
    await updatePost(id, post)
    setPosts((prev) => prev.map((p) => (p.id === id ? { ...p, ...post } : p)))
  }

  // 삭제: 그 id만 빼고 나머지로 새 목록을 만든다
  async function remove(id) {
    setError(null)
    await deletePost(id)
    setPosts((prev) => prev.filter((p) => p.id !== id))
  }

  return { posts, loading, error, add, edit, remove }
}

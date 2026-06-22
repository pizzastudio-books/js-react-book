import { useState, useEffect } from 'react'

function PostList() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function loadPosts() {
      try {
        const res = await fetch('https://jsonplaceholder.typicode.com/posts')
        if (!res.ok) {
          throw new Error(`서버 응답 오류: ${res.status}`)
        }
        const data = await res.json()
        setPosts(data.slice(0, 5)) // 받아 온 것 중 앞 5개만
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    loadPosts()
  }, [])

  if (loading) {
    return (
      <div className="demo">
        <p className="status-loading">글을 불러오는 중…</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="demo">
        <p className="status-error">불러오기에 실패했어요: {error}</p>
      </div>
    )
  }

  return (
    <div className="demo">
      <ul className="post-list">
        {posts.map((post) => (
          <li key={post.id}>
            <div className="post-title">{post.title}</div>
            <div className="post-body">{post.body}</div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default PostList

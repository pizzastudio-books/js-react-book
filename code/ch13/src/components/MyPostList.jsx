// 연습문제 정답: 1·2단계 + 도전 A(다시 불러오기)까지 적용한 글 목록 컴포넌트입니다.
import { useState, useEffect } from 'react'

function MyPostList() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // useEffect 안과 버튼 양쪽에서 부르려고 컴포넌트 본문에 함수를 둡니다
  async function loadPosts() {
    setLoading(true)
    setError(null)

    try {
      const res = await fetch('https://jsonplaceholder.typicode.com/posts')
      if (!res.ok) {
        throw new Error(`서버 응답 오류: ${res.status}`)
      }
      const data = await res.json()
      setPosts(data.slice(0, 10)) // 앞 10개만
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadPosts()
  }, [])

  return (
    <div className="demo">
      <div className="toolbar">
        <button className="primary" onClick={loadPosts} disabled={loading}>
          다시 불러오기
        </button>
        {!loading && !error && <span className="hint">글 {posts.length}개</span>}
      </div>

      {loading && <p className="status-loading">글을 불러오는 중…</p>}

      {error && <p className="status-error">불러오기에 실패했어요: {error}</p>}

      {!loading && !error && (
        <ul className="post-list">
          {posts.map((post) => (
            <li key={post.id}>
              <div className="post-title">{post.title}</div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default MyPostList

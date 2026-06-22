import { useState } from 'react'
import { usePosts } from './hooks/usePosts'
import PostForm from './components/PostForm'
import PostList from './components/PostList'

// 마지막 조립: 데이터는 usePosts에서 가져오고, 화면 조각에 연결만 한다
function App() {
  const { posts, loading, error, add, edit, remove } = usePosts()
  const [editingPost, setEditingPost] = useState(null)

  async function handleSubmit(data) {
    try {
      if (editingPost) {
        await edit(editingPost.id, data)
        setEditingPost(null)
      } else {
        await add(data)
      }
    } catch (err) {
      alert(err.message)
    }
  }

  async function handleDelete(id) {
    if (!window.confirm('정말 삭제할까요?')) return
    try {
      await remove(id)
    } catch (err) {
      alert(err.message)
    }
  }

  return (
    <div>
      <h1>미니 게시판 (CRUD)</h1>
      <p className="subtitle">
        GET / POST / PUT / DELETE로 글을 불러오고 추가·수정·삭제합니다.
      </p>

      <PostForm
        editingPost={editingPost}
        onSubmit={handleSubmit}
        onCancel={() => setEditingPost(null)}
      />

      <PostList
        posts={posts}
        loading={loading}
        error={error}
        onEdit={setEditingPost}
        onDelete={handleDelete}
      />
    </div>
  )
}

export default App

import { useState, useEffect } from 'react'

// 하나의 폼으로 새 글 작성과 수정을 함께 한다
function PostForm({ editingPost, onSubmit, onCancel }) {
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')

  // 수정 중인 글이 들어오면 입력칸을 그 글로 채우고, 아니면 빈칸으로 둔다
  useEffect(() => {
    if (editingPost) {
      setTitle(editingPost.title)
      setBody(editingPost.body)
    } else {
      setTitle('')
      setBody('')
    }
  }, [editingPost])

  function handleSubmit(e) {
    e.preventDefault() // 버튼을 눌러도 페이지가 새로고침되지 않게 한다

    if (title.trim() === '') {
      alert('제목을 입력하세요.')
      return
    }

    onSubmit({ title: title.trim(), body: body.trim() })
    setTitle('')
    setBody('')
  }

  const isEditing = Boolean(editingPost)

  return (
    <form className="form card" onSubmit={handleSubmit}>
      <h2>{isEditing ? '글 수정' : '새 글 작성'}</h2>

      <input
        type="text"
        placeholder="제목"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        placeholder="내용"
        value={body}
        onChange={(e) => setBody(e.target.value)}
      />

      <div className="button-row">
        <button type="submit">{isEditing ? '수정 저장' : '추가'}</button>
        {isEditing && (
          <button type="button" className="secondary" onClick={onCancel}>
            취소
          </button>
        )}
      </div>
    </form>
  )
}

export default PostForm

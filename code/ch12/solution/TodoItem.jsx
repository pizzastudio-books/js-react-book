// 연습문제 정답 (비교용) — TodoItem
// 문제 3(도전) "더블클릭으로 글자 고치기"까지 포함했습니다.

import { useState } from 'react'

function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false)
  const [draft, setDraft] = useState(todo.text)

  function save() {
    onEdit(todo.id, draft)
    setIsEditing(false)
  }

  if (isEditing) {
    return (
      <li className="todo-item">
        <input
          type="text"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onBlur={save}
          onKeyDown={(event) => {
            if (event.key === 'Enter') save()
            if (event.key === 'Escape') {
              setDraft(todo.text)
              setIsEditing(false)
            }
          }}
          autoFocus
        />
        <button className="ghost" onClick={save}>
          저장
        </button>
      </li>
    )
  }

  return (
    <li className="todo-item">
      <input
        type="checkbox"
        checked={todo.done}
        onChange={() => onToggle(todo.id)}
      />
      <span
        className={`text ${todo.done ? 'done' : ''}`}
        onDoubleClick={() => {
          setDraft(todo.text)
          setIsEditing(true)
        }}
        title="더블클릭하면 고칠 수 있어요"
      >
        {todo.text}
      </span>
      <button className="danger" onClick={() => onDelete(todo.id)}>
        삭제
      </button>
    </li>
  )
}

export default TodoItem

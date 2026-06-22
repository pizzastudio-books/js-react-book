// 연습문제 정답 (비교용) — TodoApp
// 문제 1(완료 개수) + 문제 2(필터 버튼) + 문제 3(인라인 편집)을 모두 반영했습니다.

import { useState } from 'react'
import TodoItem from './TodoItem.jsx'

function TodoApp() {
  const [todos, setTodos] = useState([
    { id: crypto.randomUUID(), text: 'React 복습하기', done: false },
    { id: crypto.randomUUID(), text: '물 마시기', done: true },
  ])
  const [text, setText] = useState('')

  // 현재 필터 ('all' | 'done' | 'active')
  const [filter, setFilter] = useState('all')

  function handleAdd(event) {
    event.preventDefault()
    const trimmed = text.trim()
    if (trimmed === '') return
    const newTodo = { id: crypto.randomUUID(), text: trimmed, done: false }
    setTodos((prev) => [...prev, newTodo])
    setText('')
  }

  function handleToggle(id) {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo
      )
    )
  }

  function handleDelete(id) {
    setTodos((prev) => prev.filter((todo) => todo.id !== id))
  }

  function handleEdit(id, newText) {
    const trimmed = newText.trim()
    if (trimmed === '') return
    setTodos((prev) =>
      prev.map((todo) => (todo.id === id ? { ...todo, text: trimmed } : todo))
    )
  }

  // 완료 개수는 새 state가 아니라 todos에서 그때그때 셉니다.
  const doneCount = todos.filter((todo) => todo.done).length

  // 화면에 그릴 때만 걸러냅니다. 원본 todos는 그대로 둡니다.
  const visibleTodos = todos.filter((todo) => {
    if (filter === 'done') return todo.done
    if (filter === 'active') return !todo.done
    return true
  })

  return (
    <div className="card">
      <h2>할 일 추가</h2>

      <form className="todo-form" onSubmit={handleAdd}>
        <input
          type="text"
          placeholder="할 일을 입력하세요"
          value={text}
          onChange={(event) => setText(event.target.value)}
        />
        <button type="submit">추가</button>
      </form>

      <div className="todo-form">
        <button
          className={filter === 'all' ? '' : 'ghost'}
          onClick={() => setFilter('all')}
        >
          전체
        </button>
        <button
          className={filter === 'active' ? '' : 'ghost'}
          onClick={() => setFilter('active')}
        >
          미완료
        </button>
        <button
          className={filter === 'done' ? '' : 'ghost'}
          onClick={() => setFilter('done')}
        >
          완료
        </button>
      </div>

      {visibleTodos.length === 0 ? (
        <p className="empty">보여 줄 할 일이 없어요.</p>
      ) : (
        <ul className="todo-list">
          {visibleTodos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={handleToggle}
              onDelete={handleDelete}
              onEdit={handleEdit}
            />
          ))}
        </ul>
      )}

      {todos.length > 0 && (
        <p className="count">
          전체 {todos.length}개 · 완료 {doneCount}개
        </p>
      )}
    </div>
  )
}

export default TodoApp

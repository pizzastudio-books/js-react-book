import { useState } from 'react'
import TodoItem from './TodoItem.jsx'

function TodoApp() {
  const [todos, setTodos] = useState([
    { id: crypto.randomUUID(), text: 'React 복습하기', done: false },
    { id: crypto.randomUUID(), text: '물 마시기', done: true },
  ])

  const [text, setText] = useState('')

  function handleAdd(event) {
    event.preventDefault() // form 제출 시 새로고침을 막습니다

    const trimmed = text.trim()
    if (trimmed === '') return // 빈 값이면 추가하지 않습니다

    const newTodo = { id: crypto.randomUUID(), text: trimmed, done: false }
    setTodos((prev) => [...prev, newTodo]) // 앞의 항목을 그대로 두고 새 배열을 만듭니다

    setText('') // 입력칸을 비웁니다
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

      {todos.length === 0 ? (
        <p className="empty">할 일이 없어요. 위에서 하나 추가해 보세요.</p>
      ) : (
        <ul className="todo-list">
          {todos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={handleToggle}
              onDelete={handleDelete}
            />
          ))}
        </ul>
      )}

      {todos.length > 0 && (
        <p className="count">전체 {todos.length}개</p>
      )}
    </div>
  )
}

export default TodoApp

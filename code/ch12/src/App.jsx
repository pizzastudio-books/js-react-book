import TodoApp from './components/TodoApp.jsx'

function App() {
  return (
    <div>
      <h1>나의 할 일 목록</h1>
      <p className="subtitle">
        데이터(배열)만 바꾸면 화면이 따라 바뀝니다.
      </p>

      <TodoApp />
    </div>
  )
}

export default App

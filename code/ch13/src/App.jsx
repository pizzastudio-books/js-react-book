import UserList from './components/UserList.jsx'
import PostList from './components/PostList.jsx'
import MyPostList from './components/MyPostList.jsx'

function App() {
  return (
    <div className="app">
      <h1>13장 · useEffect와 데이터 가져오기</h1>
      <p className="lead">
        화면이 처음 뜰 때 서버에서 데이터를 받아 와 보여 줍니다. 불러오는 중 ·
        실패 · 다 받음, 세 경우를 함께 다룹니다.
      </p>

      <section className="section">
        <h2>1. UserList — 화면이 뜨면 사용자 목록을 받아 온다</h2>
        <UserList />
      </section>

      <section className="section">
        <h2>2. PostList — 같은 방법 한 번 더 (글 5개만)</h2>
        <PostList />
      </section>

      <section className="section">
        <h2>3. MyPostList — 문제: 다시 불러오기 버튼까지</h2>
        <MyPostList />
      </section>
    </div>
  )
}

export default App

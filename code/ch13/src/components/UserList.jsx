import { useState, useEffect } from 'react'

function UserList() {
  // 받아 온 데이터 / 불러오는 중인가 / 실패했나
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    // useEffect의 첫 함수에는 async를 못 붙이므로, 안에서 함수를 만들어 부릅니다
    async function loadUsers() {
      try {
        const res = await fetch('https://jsonplaceholder.typicode.com/users')

        // fetch는 404 같은 응답도 일단 받아 오므로, 직접 확인해 실패로 넘깁니다
        if (!res.ok) {
          throw new Error(`서버 응답 오류: ${res.status}`)
        }

        const data = await res.json()
        setUsers(data) // 잘 받으면 데이터에 넣고
      } catch (err) {
        setError(err.message) // 실패하면 실패에 넣고
      } finally {
        setLoading(false) // 성공이든 실패든, 불러오기는 끝났다고 표시
      }
    }

    loadUsers()
  }, []) // 빈 배열 = 화면이 처음 뜰 때 한 번만

  if (loading) {
    return (
      <div className="demo">
        <p className="status-loading">사용자 목록을 불러오는 중…</p>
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
      <p className="hint">서버에서 받아 온 사용자 {users.length}명</p>
      <ul className="user-list">
        {users.map((user) => (
          <li key={user.id}>
            <div className="name">{user.name}</div>
            <div className="email">{user.email}</div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default UserList

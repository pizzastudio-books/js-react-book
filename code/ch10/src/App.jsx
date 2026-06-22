import Greeting from './components/Greeting.jsx'
import ProfileCard from './components/ProfileCard.jsx'

function App() {
  const myName = '수진'

  return (
    <div className="app">
      <h1>10장 · JSX·컴포넌트·props</h1>
      <p className="lead">JSX·컴포넌트·props를 직접 눈으로 확인합니다.</p>

      <section className="section">
        <h2>1. Greeting — 이름을 props로 넘기기</h2>
        <Greeting name={myName} />
        <Greeting name="민준" />
      </section>

      <section className="section">
        <h2>2. ProfileCard — 같은 카드, 다른 데이터</h2>
        <div className="card-list">
          <ProfileCard
            name="수진"
            role="프론트엔드 입문"
            hobbies={['커피', '러닝', '사진']}
          />

          <ProfileCard
            name="민준"
            role="백엔드 입문"
            hobbies={['등산', '기타']}
          />

          <ProfileCard
            name="지우"
            role="디자이너 → 개발 전향"
            hobbies={['드로잉', '요가', '독서', '여행']}
          />
        </div>
      </section>
    </div>
  )
}

export default App

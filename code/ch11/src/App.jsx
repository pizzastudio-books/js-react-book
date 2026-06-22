import Counter from "./components/Counter.jsx";
import Toggle from "./components/Toggle.jsx";
import TextCounter from "./components/TextCounter.jsx";
import PasswordField from "./components/PasswordField.jsx";

function App() {
  return (
    <div className="app">
      <h1>11장 · 변하는 화면</h1>
      <p className="lead">
        state(useState)와 이벤트 — 버튼을 누르면 화면이 다시 그려집니다.
      </p>

      <section className="section">
        <h2>1. Counter — 숫자를 기억하고 바꾸기</h2>
        <Counter />
      </section>

      <section className="section">
        <h2>2. Toggle — 좋아요 켜고 끄기 (true / false)</h2>
        <Toggle />
      </section>

      <section className="section">
        <h2>3. TextCounter — 입력 글자 수 세기</h2>
        <TextCounter />
      </section>

      <section className="section">
        <h2>4. PasswordField — 비밀번호 보기 토글</h2>
        <PasswordField />
      </section>
    </div>
  );
}

export default App;

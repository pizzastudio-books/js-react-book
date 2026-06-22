import { ThemeProvider, useTheme } from "./context/ThemeContext.jsx";
import { UserProvider } from "./context/UserContext.jsx";
import ThemeToggleButton from "./components/ThemeToggleButton.jsx";
import ToggleBox from "./components/ToggleBox.jsx";
import FocusInput from "./components/FocusInput.jsx";
import CounterDemo from "./components/CounterDemo.jsx";
import UserHeader from "./components/UserHeader.jsx";
import UserGreeting from "./components/UserGreeting.jsx";

function Layout() {
  const { isDark } = useTheme();

  return (
    <div className={`app ${isDark ? "dark" : "light"}`}>
      <h1>15장 · 커스텀 훅 · useRef · Context</h1>

      <section className="section">
        <h2>1. Context — props 없이 다크 모드 켜기</h2>
        <ThemeToggleButton />
      </section>

      <section className="section">
        <h2>2. 커스텀 훅 — useToggle / useCounter</h2>
        <ToggleBox />
        <div className="gap" />
        <CounterDemo />
      </section>

      <section className="section">
        <h2>3. useRef — 입력 칸에 커서 넣기</h2>
        <FocusInput />
      </section>

      <section className="section">
        <h2>4. Context — 떨어진 두 컴포넌트가 같은 이름 공유</h2>
        <UserHeader />
        <div className="gap" />
        <UserGreeting />
      </section>
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <UserProvider>
        <Layout />
      </UserProvider>
    </ThemeProvider>
  );
}

export default App;

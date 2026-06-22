import { useTheme } from "../context/ThemeContext.jsx";

function ThemeToggleButton() {
  const { isDark, toggleTheme } = useTheme(); // 통에서 바로 꺼냅니다

  return (
    <button className="primary" onClick={toggleTheme}>
      {isDark ? "라이트 모드로" : "다크 모드로"}
    </button>
  );
}

export default ThemeToggleButton;

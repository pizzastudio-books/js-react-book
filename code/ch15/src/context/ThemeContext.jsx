import { createContext, useContext } from "react";
import useLocalStorage from "../hooks/useLocalStorage.js";

const ThemeContext = createContext(null); // 1) 빈 통 만들기

export function ThemeProvider({ children }) {
  const [isDark, setIsDark] = useLocalStorage("ch15-dark-mode", false);

  function toggleTheme() {
    setIsDark((prev) => !prev);
  }

  const value = { isDark, toggleTheme };

  // 2) 통을 감싸고 value에 나눠 줄 값을 넣습니다
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

// 3) 어디서든 통에서 값을 꺼내는 우리 훅
export function useTheme() {
  const context = useContext(ThemeContext);

  if (context === null) {
    throw new Error("useTheme은 <ThemeProvider> 안에서만 쓸 수 있습니다.");
  }

  return context;
}

export default ThemeContext;

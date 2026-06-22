import { useState, useEffect } from "react";

function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    const saved = localStorage.getItem(key); // 저장된 값을 읽습니다
    return saved !== null ? JSON.parse(saved) : initialValue;
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value)); // 값이 바뀔 때마다 저장합니다
  }, [key, value]);

  return [value, setValue];
}

export default useLocalStorage;

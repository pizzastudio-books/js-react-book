import { useState } from "react";

function useToggle(initialValue = false) {
  const [value, setValue] = useState(initialValue);

  function toggle() {
    setValue((prev) => !prev); // 참이면 거짓, 거짓이면 참으로 뒤집습니다
  }

  return [value, toggle];
}

export default useToggle;

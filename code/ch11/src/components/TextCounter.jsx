import { useState } from "react";

function TextCounter() {
  const [text, setText] = useState("");

  return (
    <div className="demo">
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="아무 글자나 입력해 보세요"
      />

      <p className="hint">지금 {text.length}글자</p>
    </div>
  );
}

export default TextCounter;

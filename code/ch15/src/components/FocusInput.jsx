import { useRef } from "react";

function FocusInput() {
  const inputRef = useRef(null);
  const clickCount = useRef(0);

  function handleFocus() {
    inputRef.current.focus(); // .current 안의 진짜 입력 칸에 커서를 넣습니다

    clickCount.current = clickCount.current + 1;
    console.log("포커스 버튼 누른 횟수:", clickCount.current);
  }

  return (
    <div className="demo">
      <input
        ref={inputRef}
        type="text"
        placeholder="버튼을 누르면 여기에 커서가 들어옵니다"
      />

      <div className="button-row">
        <button onClick={handleFocus}>입력 칸에 커서 넣기</button>
      </div>

      <p className="hint">
        몇 번 눌렀는지는 콘솔(F12)에 찍힙니다. 화면 숫자는 그대로입니다.
        ref는 값을 바꿔도 화면을 다시 그리지 않습니다.
      </p>
    </div>
  );
}

export default FocusInput;

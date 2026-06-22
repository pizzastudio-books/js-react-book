import { useState } from "react";

function Toggle() {
  const [liked, setLiked] = useState(false);

  function handleToggle() {
    setLiked(!liked); // 지금 값을 반대로 뒤집습니다
  }

  return (
    <div className="demo">
      <div className="button-row">
        <button
          className={liked ? "like-button on" : "like-button"}
          onClick={handleToggle}
        >
          {liked ? "좋아요 취소" : "좋아요"}
        </button>
      </div>

      <p className="toggle-status">
        지금 상태: {liked ? "좋아요를 눌렀습니다" : "아직 안 눌렀어요"}
      </p>

      {liked && (
        <div className="secret-box">고마워요! 여러분의 첫 state 박스입니다</div>
      )}
    </div>
  );
}

export default Toggle;

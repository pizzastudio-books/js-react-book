import { Link } from "react-router-dom";

// App.jsx의 path="*" 와 짝입니다. 정한 어떤 주소에도 안 맞으면 여기로 옵니다.
export default function NotFound() {
  return (
    <div>
      <h1>404 · 페이지를 찾을 수 없습니다</h1>
      <p className="muted">없는 주소입니다. 주소를 다시 확인해 주세요.</p>
      <Link to="/">← 홈으로 돌아가기</Link>
    </div>
  );
}

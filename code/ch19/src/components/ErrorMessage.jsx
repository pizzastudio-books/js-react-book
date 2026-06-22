// code/ch19/src/components/ErrorMessage.jsx
export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="state-box error-box">
      <p>{message || '문제가 발생했습니다.'}</p>
      {onRetry && <button onClick={onRetry}>다시 시도</button>}
    </div>
  )
}

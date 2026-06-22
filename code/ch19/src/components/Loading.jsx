// code/ch19/src/components/Loading.jsx
export default function Loading({ text = '불러오는 중...' }) {
  return (
    <div className="state-box">
      <span className="spinner" aria-hidden="true" />
      <p className="muted">{text}</p>
    </div>
  )
}

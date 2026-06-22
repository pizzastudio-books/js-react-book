// code/ch18/src/components/SearchBar.jsx
export default function SearchBar({ value, onChange, onSearch }) {
  function handleSubmit(e) {
    e.preventDefault() // 폼 제출로 페이지가 새로고침되는 것을 막습니다.
    onSearch(value)
  }

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="영화 제목을 입력하세요 (예: 인셉션, 코코...)"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        autoFocus
      />
      <button type="submit" className="primary">
        검색
      </button>
    </form>
  )
}

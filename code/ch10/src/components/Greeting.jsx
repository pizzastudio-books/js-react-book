function Greeting({ name }) {
  // props는 읽기 전용이라 아래처럼 바꾸지 않는다
  // name = "딴사람";

  return (
    <p className="greeting">
      안녕하세요, <strong>{name}</strong>님! React에 오신 걸 환영합니다.
    </p>
  )
}

export default Greeting

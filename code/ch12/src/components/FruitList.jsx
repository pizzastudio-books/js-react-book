// map으로 배열을 화면에 펼치는 가장 작은 예제입니다.

function FruitList() {
  const fruits = ['사과', '바나나', '포도']

  return (
    <ul>
      {fruits.map((fruit) => (
        <li key={fruit}>{fruit}</li>
      ))}
    </ul>
  )
}

export default FruitList

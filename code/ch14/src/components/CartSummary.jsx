// code/ch14/src/components/CartSummary.jsx
// 부모가 준 items로 목록과 합계를 그리고, '빼기'를 누르면 onRemove를 호출한다
function CartSummary({ items, onRemove }) {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return (
    <div>
      {items.length === 0 ? (
        <p className="empty">아직 담은 상품이 없습니다.</p>
      ) : (
        <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
          {items.map((item) => (
            <li className="cart-row" key={item.id}>
              <span className="name">
                {item.name} × {item.quantity}
              </span>
              <span className="subtotal">
                {(item.price * item.quantity).toLocaleString()}원
              </span>

              <button className="danger" onClick={() => onRemove(item.id)}>
                빼기
              </button>
            </li>
          ))}
        </ul>
      )}

      <div className="total">
        <span>합계</span>
        <span>{total.toLocaleString()}원</span>
      </div>
    </div>
  )
}

export default CartSummary

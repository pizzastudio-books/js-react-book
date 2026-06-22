// code/ch14/src/components/CartSummary.solution.jsx
function CartSummary({ items, onRemove, onChangeQuantity, onClear }) {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <div>
      {items.length === 0 ? (
        <p className="empty">아직 담은 상품이 없습니다.</p>
      ) : (
        <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
          {items.map((item) => (
            <li className="cart-row" key={item.id}>
              <span className="name">{item.name}</span>

              <button
                className="ghost"
                onClick={() => onChangeQuantity(item.id, -1)}
              >
                −
              </button>
              <span>{item.quantity}</span>
              <button
                className="ghost"
                onClick={() => onChangeQuantity(item.id, +1)}
              >
                ＋
              </button>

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

      {items.length > 0 && <p className="count">총 {totalCount}개</p>}

      <div className="total">
        <span>합계</span>
        <span>{total.toLocaleString()}원</span>
      </div>

      {items.length > 0 && (
        <button className="ghost" style={{ marginTop: '12px' }} onClick={onClear}>
          장바구니 비우기
        </button>
      )}
    </div>
  )
}

export default CartSummary

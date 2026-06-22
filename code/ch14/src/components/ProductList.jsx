// code/ch14/src/components/ProductList.jsx
// 상품 목록을 화면에 그리고, '담기'를 누르면 부모가 준 onAdd를 호출한다
function ProductList({ products, onAdd }) {
  return (
    <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
      {products.map((product) => (
        <li className="product-row" key={product.id}>
          <span className="name">{product.name}</span>
          <span className="price">{product.price.toLocaleString()}원</span>

          <button onClick={() => onAdd(product)}>담기</button>
        </li>
      ))}
    </ul>
  )
}

export default ProductList

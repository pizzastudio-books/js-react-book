// code/ch14/src/App.jsx
import { useState } from 'react'
import Card from './components/Card.jsx'
import ProductList from './components/ProductList.jsx'
import CartSummary from './components/CartSummary.jsx'

const PRODUCTS = [
  { id: 1, name: '아메리카노', price: 4500 },
  { id: 2, name: '카페라떼', price: 5000 },
  { id: 3, name: '딸기케이크', price: 6500 },
  { id: 4, name: '쿠키', price: 3000 },
]

function App() {
  // 장바구니 값은 App에 하나만 둔다 (두 화면이 같이 쓰는 값)
  const [cart, setCart] = useState([])

  function handleAdd(product) {
    setCart((prevCart) => {
      const found = prevCart.find((item) => item.id === product.id)
      if (found) {
        // 이미 있으면 그 상품의 수량만 1 올린 새 배열을 만든다
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }
      // 없으면 수량 1로 새로 담는다
      return [...prevCart, { ...product, quantity: 1 }]
    })
  }

  function handleRemove(id) {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id))
  }

  return (
    <>
      <h1>카페 장바구니</h1>
      <Card title="상품 목록">
        <ProductList products={PRODUCTS} onAdd={handleAdd} />
      </Card>
      <Card title="장바구니">
        <CartSummary items={cart} onRemove={handleRemove} />
      </Card>
    </>
  )
}

export default App

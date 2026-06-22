// code/ch14/src/App.solution.jsx
import { useState } from 'react'
import Card from './components/Card.jsx'
import ProductList from './components/ProductList.jsx'
import CartSummary from './components/CartSummary.solution.jsx'

const PRODUCTS = [
  { id: 1, name: '아메리카노', price: 4500 },
  { id: 2, name: '카페라떼', price: 5000 },
  { id: 3, name: '딸기케이크', price: 6500 },
  { id: 4, name: '쿠키', price: 3000 },
]

function App() {
  const [cart, setCart] = useState([])

  function handleAdd(product) {
    setCart((prevCart) => {
      const found = prevCart.find((item) => item.id === product.id)
      if (found) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }
      return [...prevCart, { ...product, quantity: 1 }]
    })
  }

  function handleRemove(id) {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id))
  }

  // 수량을 바꾸는 함수도 값을 가진 App에 둔다 (1 미만으로는 내려가지 않게)
  function handleChangeQuantity(id, diff) {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + diff) }
          : item
      )
    )
  }

  function handleClear() {
    setCart([])
  }

  return (
    <>
      <h1>카페 장바구니</h1>
      <Card title="상품 목록">
        <ProductList products={PRODUCTS} onAdd={handleAdd} />
      </Card>
      <Card title="장바구니">
        <CartSummary
          items={cart}
          onRemove={handleRemove}
          onChangeQuantity={handleChangeQuantity}
          onClear={handleClear}
        />
      </Card>
    </>
  )
}

export default App

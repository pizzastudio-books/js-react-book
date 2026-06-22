import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Products from "./pages/Products.jsx";
import ProductDetail from "./pages/ProductDetail.jsx";
import NotFound from "./pages/NotFound.jsx";

export default function App() {
  return (
    <>
      {/* 상단 메뉴는 어떤 화면이든 항상 보이도록 Routes 바깥에 둡니다 */}
      <Navbar />

      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:id" element={<ProductDetail />} />

          {/* "*" 는 위 어디에도 안 맞을 때 쓰므로 반드시 맨 아래에 둡니다 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </>
  );
}

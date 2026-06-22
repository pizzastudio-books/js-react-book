import { useParams, useNavigate, Link } from "react-router-dom";
import { findProductById } from "../data/products.js";

export default function ProductDetail() {
  // useParams의 id 이름은 path="/products/:id" 의 이름과 같아야 합니다.
  const { id } = useParams();
  const navigate = useNavigate();

  const product = findProductById(id);

  if (!product) {
    return (
      <div>
        <h1>상품을 찾을 수 없습니다</h1>
        <p className="muted">id가 {id}인 상품은 없습니다.</p>
        <Link to="/products">← 상품 목록으로</Link>
      </div>
    );
  }

  return (
    <div>
      <h1>{product.name}</h1>
      <p className="price">{product.price.toLocaleString()}원</p>
      <p className="muted">{product.category}</p>
      <p>{product.desc}</p>

      <hr />

      {/* navigate(-1)은 브라우저의 뒤로 가기와 같습니다 */}
      <button onClick={() => navigate(-1)}>← 뒤로</button>{" "}
      <button className="primary" onClick={() => navigate("/products")}>
        상품 목록으로
      </button>
    </div>
  );
}

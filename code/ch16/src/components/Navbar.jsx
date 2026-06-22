import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <span className="brand">데이숍</span>

      {/* end가 있어야 주소가 정확히 "/" 일 때만 홈 메뉴에 active가 붙습니다 */}
      <NavLink to="/" end>
        홈
      </NavLink>
      <NavLink to="/about">소개</NavLink>
      <NavLink to="/products">상품</NavLink>
    </nav>
  );
}

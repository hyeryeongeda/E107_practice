import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import "../../styles/layout.css";

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const isPhotoDetail = location.pathname.startsWith("/p/");
  const [open, setOpen] = useState(false);

  // 페이지 이동하면 모바일 메뉴 자동 닫힘
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  const linkClass = ({ isActive }) => (isActive ? "on" : "");

  return (
    <header className={`nav ${isPhotoDetail ? "nav--overlay" : ""}`}>
      <div className="nav__inner">
        {/* 좌측 브랜드 */}
        <div className="nav__left">
          <NavLink to="/" end className="brand">
            Exhibition
          </NavLink>
          <span className="brand__sub">BLACK ROOM</span>
        </div>

        {/* 가운데 메뉴(데스크톱 기본 노출 / 모바일은 드롭다운) */}
        <nav className={`nav__links ${open ? "isOpen" : ""}`}>
          <NavLink to="/" end className={linkClass}>
            Home
          </NavLink>

          <NavLink to="/gallery" className={linkClass}>
            Gallery
          </NavLink>

          <NavLink to="/exhibition" className={linkClass}>
            Exhibition
          </NavLink>

          <NavLink to="/experience" className={linkClass}>
            Experience
          </NavLink>

          {/* 모바일에서만 보일 로그인/회원가입 */}
          <div className="nav__mobileAuth">
            <button className="nav__btn" onClick={() => navigate("/login")}>
              Login
            </button>
            <button className="nav__btn nav__btn--primary" onClick={() => navigate("/signup")}>
              Sign up
            </button>
          </div>
        </nav>

        {/* 우측 auth + 햄버거 */}
        <div className="nav__right">
          <button className="nav__btn" onClick={() => navigate("/login")}>
            Login
          </button>
          <button className="nav__btn nav__btn--primary" onClick={() => navigate("/signup")}>
            Sign up
          </button>

          {/* 햄버거 버튼 (모바일에서만 표시되도록 CSS로 제어) */}
          <button
            className={`nav__burger ${open ? "isOpen" : ""}`}
            onClick={() => setOpen((v) => !v)}
            aria-label="menu"
          >
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}

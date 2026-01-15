import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import "../../styles/layout.css";

export default function Layout() {
  const location = useLocation();
  const isPhotoDetail = location.pathname.startsWith("/p/");

  return (
    <div className={`app ${isPhotoDetail ? "app--overlay" : ""}`}>
      <Navbar isOverlay={isPhotoDetail} />

      <div className="page" key={location.pathname}>
        <Outlet />
      </div>

      <footer className={`footer ${isPhotoDetail ? "footer--hidden" : ""}`}>
        <div className="footer__inner">
          <span>© 2026 hyeryeong-like Gallery</span>
          <span className="dot">•</span>
          <span>Minimal photo showcase</span>
        </div>
      </footer>
    </div>
  );
}

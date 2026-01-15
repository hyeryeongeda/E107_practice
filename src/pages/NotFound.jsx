import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <main style={{ padding: "120px 20px", textAlign: "center" }}>
      <h1 style={{ fontSize: 42, marginBottom: 8 }}>404</h1>
      <p style={{ opacity: 0.7, marginBottom: 20 }}>페이지를 찾을 수 없어요.</p>
      <Link to="/gallery" style={{ color: "white" }}>
        Gallery로 가기 →
      </Link>
    </main>
  );
}

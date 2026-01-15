import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import "../styles/gallery.css";
import { PHOTOS } from "../data/photos.js";

export default function Gallery() {
  const [mode, setMode] = useState("grid"); // 'grid' | 'list'
  const [query, setQuery] = useState("");

  const photos = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PHOTOS;
    return PHOTOS.filter((p) => {
      const hay = [
        p.title,
        p.userName,
        ...(p.tags || []),
        p.createdAt,
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }, [query]);

  return (
    <main className="gallery">
      <div className="gallery__top">
        <div>
          <h1 className="gallery__title">Gallery</h1>
          <p className="gallery__sub">
            List / Grid 토글 + 검색 + 카드 클릭 시 상세 모달
          </p>
        </div>

        <div className="gallery__controls">
          <input
            className="search"
            placeholder="Search title / user / tag..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <div className="toggle">
            <button
              className={mode === "list" ? "on" : ""}
              onClick={() => setMode("list")}
            >
              List
            </button>
            <button
              className={mode === "grid" ? "on" : ""}
              onClick={() => setMode("grid")}
            >
              Grid
            </button>
          </div>
        </div>
      </div>

      {mode === "grid" ? (
        <div className="masonry">
          {photos.map((p) => (
            <Link key={p.id} to={`/p/${p.id}`} className="masonry-card">
              <div className="img-wrap">
                <img src={p.thumbUrl} alt={p.title} loading="lazy" />
              </div>
              <div className="card-meta">
                <div className="card-title">{p.title ?? "Untitled"}</div>
                <div className="card-sub">
                  <span>by {p.userName}</span>
                  <span className="dot">•</span>
                  <span>{p.createdAt}</span>
                </div>
                <div className="tag-row">
                  {(p.tags || []).slice(0, 3).map((t) => (
                    <span key={t} className="tag">
                      #{t}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="list">
          {photos.map((p) => (
            <Link key={p.id} to={`/p/${p.id}`} className="list-row">
              <img className="list-thumb" src={p.thumbUrl} alt={p.title} />
              <div className="list-meta">
                <div className="list-title">{p.title}</div>
                <div className="list-sub">
                  <span>by {p.userName}</span>
                  <span className="dot">•</span>
                  <span>{p.createdAt}</span>
                  <span className="dot">•</span>
                  <span className="muted">
                    {(p.tags || []).slice(0, 4).map((t) => `#${t}`).join(" ")}
                  </span>
                </div>
              </div>
              <div className="list-go">View →</div>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}

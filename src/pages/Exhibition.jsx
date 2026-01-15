import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { PHOTOS } from "../data/photos.js";
import "../styles/exhibition.css";
import gsap from "gsap";

// ✅ 슬라이드 제거: ROOMS만 사용
// ROOMS의 "1"~"8"은 PHOTOS의 0~7(앞 8개)을 의미한다고 보면 됨.
const ROOMS = [
  { back: ["3", "6"], left: ["7", "1", "2"], right: ["4", "5", "8"] },
  { back: ["1", "6"], left: ["3", "4", "5"], right: ["8", "7", "2"] },
  { back: ["1", "6"], left: ["3", "4", "5"], right: ["8", "7", "2"] },
  { back: ["3", "6"], left: ["7", "1", "2"], right: ["4", "5", "8"] },
  { back: ["7", "5"], left: ["6", "4", "3"], right: ["2", "1", "8"] },
];

// ✅ PHOTOS가 {thumbUrl, fullUrl}인 구조에 맞춰서 URL 뽑기
function photoByRoomNumber(nStr) {
  if (!PHOTOS?.length) return null;
  const n = Number(nStr);
  const idx = ((n - 1) % PHOTOS.length + PHOTOS.length) % PHOTOS.length; // 안전 순환
  return PHOTOS[idx];
}

function photoUrl(nStr) {
  const p = photoByRoomNumber(nStr);
  if (!p) return "";
  // 전시 벽면은 thumbUrl 사용(가볍게). 필요하면 fullUrl로 바꿔도 됨.
  return p.thumbUrl || p.fullUrl || "";
}

function photoAlt(nStr) {
  const p = photoByRoomNumber(nStr);
  if (!p) return "photo";
  return `${p.title ?? "photo"} - ${p.artist ?? ""}`.trim();
}

function Room({ room, isCurrent }) {
  const renderImg = (n, keyPrefix) => {
    const p = photoByRoomNumber(n); // 너 코드에 있는 함수 그대로 사용
    if (!p) return null;

    return (
      <Link key={`${keyPrefix}-${n}`} to={`/p/${p.id}`} className="room__link">
        <img className="room__img" src={p.thumbUrl || p.fullUrl} alt={`${p.title} - ${p.artist}`} />
      </Link>
    );
  };

  return (
    <div className={`room ${isCurrent ? "room--current" : ""}`}>
      <div className="room__side room__side--back">{room.back.map((n) => renderImg(n, "b"))}</div>
      <div className="room__side room__side--left">{room.left.map((n) => renderImg(n, "l"))}</div>
      <div className="room__side room__side--right">{room.right.map((n) => renderImg(n, "r"))}</div>
      <div className="room__side room__side--bottom"></div>
    </div>
  );
}


export default function Exhibition() {
  const [idx, setIdx] = React.useState(0);
  const [loading, setLoading] = React.useState(true);

  const scrollerRef = useRef(null);
  const wheelLockRef = useRef(false);

  const total = React.useMemo(() => ROOMS.length, []);

  const go = (dir) => {
    setIdx((prev) => {
      const next = dir === "next" ? (prev + 1) % total : (prev - 1 + total) % total;
      return next;
    });
  };

  // ✅ 로더: window load 기준(최소)
  useEffect(() => {
    const onLoad = () => setLoading(false);
    if (document.readyState === "complete") onLoad();
    else window.addEventListener("load", onLoad);
    return () => window.removeEventListener("load", onLoad);
  }, []);

  // ✅ 휠로 다음/이전 룸
  useEffect(() => {
    const onWheel = (e) => {
      e.preventDefault();
      if (wheelLockRef.current) return;
      wheelLockRef.current = true;

      if (e.deltaY > 0) go("next");
      else go("prev");

      setTimeout(() => (wheelLockRef.current = false), 450);
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("wheel", onWheel, { passive: false });

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("wheel", onWheel);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [total]);

  // ✅ 키보드 이동
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowRight") go("next");
      if (e.key === "ArrowLeft") go("prev");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [total]);

  // ✅ 룸 전환 시 간단 페이드 (gsap 사용)
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    gsap.killTweensOf(el);
    gsap.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.35, ease: "power2.out" });
  }, [idx]);

  return (
    <>
      {/* 필요하면 홈으로 돌아가기 */}
      <div style={{ position: "fixed", top: 16, left: 16, zIndex: 9999 }}>
        <Link to="/" style={{ color: "#fff", textDecoration: "none", opacity: 0.7 }}>
          ← Home
        </Link>
      </div>

      <div className="container">
        <div className="scroller" ref={scrollerRef}>
          {ROOMS.map((r, i) => (
            <Room key={`room-${i}`} room={r} isCurrent={i === idx} />
          ))}
        </div>

        {/* 좌/우 버튼만 남김 (슬라이드 UI 제거) */}
        <div style={{ position: "fixed", right: 16, bottom: 16, display: "flex", gap: 10, zIndex: 9999 }}>
          <button type="button" className="btn btn--nav" onClick={() => go("prev")}>
            ←
          </button>
          <button type="button" className="btn btn--nav" onClick={() => go("next")}>
            →
          </button>
        </div>
      </div>

      <div className={`overlay overlay--loader ${loading ? "overlay--active" : ""}`}>
        <div className="loader">
          <div></div>
          <div></div>
          <div></div>
        </div>
      </div>
    </>
  );
}

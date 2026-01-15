import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { PHOTOS } from "../data/photos.js";
import "../styles/home.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "@studio-freight/lenis";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  // 데이터 분배 (3열)
  const col1 = PHOTOS.filter((_, i) => i % 3 === 0);
  const col2 = PHOTOS.filter((_, i) => i % 3 === 1);
  const col3 = PHOTOS.filter((_, i) => i % 3 === 2);

  const containerRef = useRef(null);

  useEffect(() => {
    // 1. 부드러운 스크롤 (Lenis)
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // 2. 패럴랙스 효과 (속도 차이만 줌)
    const ctx = gsap.context(() => {
      // 가운데 열 (천천히 움직임)
      gsap.to(".col-2", {
        yPercent: 15, // 스크롤할 때 약간 아래로 밀림 (천천히 올라가는 느낌)
        ease: "none",
        scrollTrigger: {
          trigger: ".gallery-grid",
          start: "top top",
          end: "bottom bottom",
          scrub: true,
        },
      });

      // 양쪽 열 (조금 더 빠르게 움직임)
      gsap.to(".col-1, .col-3", {
        yPercent: -15, // 스크롤할 때 약간 위로 당겨짐 (빠르게 올라가는 느낌)
        ease: "none",
        scrollTrigger: {
          trigger: ".gallery-grid",
          start: "top top",
          end: "bottom bottom",
          scrub: true,
        },
      });
      
      // 오프닝 애니메이션
      gsap.from(".gallery-item", {
        y: 100,
        opacity: 0,
        duration: 1.5,
        stagger: 0.1,
        ease: "power3.out"
      });
      
    }, containerRef);

    return () => {
      lenis.destroy();
      ctx.revert();
    };
  }, []);

  return (
    <main className="main-container" ref={containerRef}>
      {/* 고정 타이틀 */}
      <div className="hero-text">
        <h1>LUMEN</h1>
        <p>Digital Art Space</p>
      </div>

      <div className="gallery-grid">
        {/* 첫 번째 열 */}
        <div className="gallery-col col-1">
          {col1.map((photo) => (
            <Link to={`/p/${photo.id}`} key={photo.id} className="gallery-item">
              <div className="img-box">
                <img src={photo.thumbUrl} alt={photo.title} />
              </div>
              <div className="item-info">
                <span className="info-title">{photo.title}</span>
                <span className="info-artist">{photo.artist}</span>
              </div>
            </Link>
          ))}
        </div>

        {/* 두 번째 열 (가운데) */}
        <div className="gallery-col col-2">
          {col2.map((photo) => (
            <Link to={`/p/${photo.id}`} key={photo.id} className="gallery-item">
              <div className="img-box">
                <img src={photo.thumbUrl} alt={photo.title} />
              </div>
              <div className="item-info">
                <span className="info-title">{photo.title}</span>
                <span className="info-artist">{photo.artist}</span>
              </div>
            </Link>
          ))}
        </div>

        {/* 세 번째 열 */}
        <div className="gallery-col col-3">
          {col3.map((photo) => (
            <Link to={`/p/${photo.id}`} key={photo.id} className="gallery-item">
              <div className="img-box">
                <img src={photo.thumbUrl} alt={photo.title} />
              </div>
              <div className="item-info">
                <span className="info-title">{photo.title}</span>
                <span className="info-artist">{photo.artist}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import "../styles/experience.css";
import { PHOTOS } from "../data/photos";

gsap.registerPlugin(ScrollTrigger);

export default function Experience() {
  const rootRef = useRef(null);
  const stageRef = useRef(null);
  const trackRef = useRef(null);

  useLayoutEffect(() => {
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    if (reduce) return;

    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(rootRef);

      // 1) 메인 "핀" 스테이지: 스크롤로 카드/타이포/배경이 변함
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stageRef.current,
          start: "top top",
          end: "+=2600",
          scrub: 1,
          pin: true,
          anticipatePin: 1,
        },
      });

      tl.to(q(".stage__bg"), { opacity: 0.75 }, 0)
        .to(q(".stage__title"), { y: -30, letterSpacing: "0.6px" }, 0)
        .to(q(".stage__sub"), { opacity: 0.15, y: 10 }, 0.05)
        .to(q(".card--a"), { x: -140, y: -40, rotate: -8, scale: 1.06 }, 0.1)
        .to(q(".card--b"), { x: 120, y: 30, rotate: 10, scale: 1.12 }, 0.18)
        .to(q(".card--c"), { x: -20, y: 120, rotate: 4, scale: 0.96 }, 0.22)
        .to(q(".stage__glow"), { opacity: 1, scale: 1.1 }, 0.2)
        .to(q(".stage__mask"), { clipPath: "inset(0% 0% 0% 0% round 28px)" }, 0.35);

      // 2) 가로 스크롤 섹션(핀) — “Experience” 느낌 자주 쓰는 패턴
      const track = trackRef.current;
      const scrollWidth = () => track.scrollWidth - track.clientWidth;

      gsap.to(track, {
        x: () => -scrollWidth(),
        ease: "none",
        scrollTrigger: {
          trigger: q(".hscroll")[0],
          start: "top top",
          end: () => `+=${track.scrollWidth}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // 리사이즈 대응
      ScrollTrigger.addEventListener("refreshInit", () => gsap.set(track, { x: 0 }));
      ScrollTrigger.refresh();
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const a = PHOTOS[0];
  const b = PHOTOS[1];
  const c = PHOTOS[2];

  return (
    <main ref={rootRef} className="exp">
      {/* INTRO */}
      <section className="intro">
        <div className="intro__inner">
          <p className="kicker">EXPERIENCE</p>
          <h1 className="intro__title">
            Scroll-driven
            <br /> motion study
          </h1>
          <p className="intro__sub">
            GSAP ScrollTrigger + Lenis로 “스크롤이 애니메이션을 조종”하게 만들기.
            (the-artery류 전시/포트폴리오 사이트에서 가장 많이 쓰는 구조)
          </p>
        </div>
      </section>

      {/* PINNED STAGE */}
      <section ref={stageRef} className="stage">
        <div className="stage__bg" />
        <div className="stage__glow" />

        <div className="stage__inner">
          <div className="stage__copy">
            <p className="kicker">CURATED / USERS</p>
            <h2 className="stage__title">A moving gallery.</h2>
            <p className="stage__sub">
              스크롤에 따라 카드 위치/회전/스케일이 바뀌고,
              타이포/배경도 같이 반응하는 “전시형 히어로”.
            </p>
          </div>

          <div className="stage__mask">
            <div className="cards">
              <figure className="card card--a">
                <img src={a.thumbUrl} alt={a.title} />
                <figcaption>{a.title}</figcaption>
              </figure>
              <figure className="card card--b">
                <img src={b.thumbUrl} alt={b.title} />
                <figcaption>{b.title}</figcaption>
              </figure>
              <figure className="card card--c">
                <img src={c.thumbUrl} alt={c.title} />
                <figcaption>{c.title}</figcaption>
              </figure>
            </div>
          </div>

          <div className="hint">Scroll ↓</div>
        </div>
      </section>

      {/* HORIZONTAL SCROLL */}
      <section className="hscroll">
        <div className="hscroll__top">
          <h3 className="hscroll__title">Projects strip</h3>
          <p className="hscroll__sub">가로로 “전시 벽”을 스크롤로 넘기는 느낌.</p>
        </div>

        <div className="track" ref={trackRef}>
          {PHOTOS.concat(PHOTOS).slice(0, 12).map((p, i) => (
            <article key={`${p.id}-${i}`} className="panel">
              <img src={p.thumbUrl} alt={p.title} />
              <div className="panel__meta">
                <span className="panel__title">{p.title}</span>
                <span className="panel__sub">by {p.userName}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* OUTRO */}
      <section className="outro">
        <div className="outro__inner">
          <h3 className="outro__title">Next step</h3>
          <p className="outro__sub">
            여기서 더 “the-artery 급”으로 가려면
            WebGL(R3F)로 왜곡/디스토션/3D 오브젝트 레이어를 얹는 방식이 정석.
          </p>
        </div>
      </section>
    </main>
  );
}

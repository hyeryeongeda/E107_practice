import { useEffect, useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "../../styles/modal.css";
import { PHOTOS, clampIndex, getPhotoIndexById } from "../../data/photos.js";

export default function PhotoDetail() {
  const { id } = useParams();
  const nav = useNavigate();

  const idx = useMemo(() => getPhotoIndexById(id), [id]);
  const photo = idx >= 0 ? PHOTOS[idx] : null;

  const goClose = () => nav(-1); // 갤러리에서 들어오면 뒤로가기=닫기
  const goPrev = () => {
    const nextIdx = clampIndex(idx - 1);
    nav(`/p/${PHOTOS[nextIdx].id}`, { replace: true });
  };
  const goNext = () => {
    const nextIdx = clampIndex(idx + 1);
    nav(`/p/${PHOTOS[nextIdx].id}`, { replace: true });
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") goClose();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idx]);

  if (!photo) {
    return (
      <div className="modal">
        <div className="modal__backdrop" onClick={goClose} />
        <div className="modal__panel">
          <div className="modal__top">
            <button className="icon-btn" onClick={goClose}>
              Close
            </button>
          </div>
          <div className="modal__content">
            <p>존재하지 않는 사진입니다.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="modal" role="dialog" aria-modal="true">
      <div className="modal__backdrop" onClick={goClose} />

      <div className="modal__panel">
        <div className="modal__top">
          <div className="modal__title">
            <span className="kicker">Photo</span>
            <span className="headline">{photo.title}</span>
          </div>

          <div className="modal__actions">
            <button className="icon-btn" onClick={goPrev} title="Prev (←)">
              Prev
            </button>
            <button className="icon-btn" onClick={goNext} title="Next (→)">
              Next
            </button>
            <button className="icon-btn icon-btn--close" onClick={goClose} title="Close (ESC)">
              Close
            </button>
          </div>
        </div>

        <div className="modal__content">
          <div className="viewer">
            <img src={photo.fullUrl} alt={photo.title} />
          </div>

          <aside className="info">
            <div className="info-row">
              <span className="label">Artist</span>
              <span className="value">{photo.userName}</span>
            </div>
            <div className="info-row">
              <span className="label">Date</span>
              <span className="value">{photo.createdAt}</span>
            </div>
            <div className="info-row">
              <span className="label">Size</span>
              <span className="value">
                {photo.width} × {photo.height}
              </span>
            </div>

            <div className="divider" />

            <div className="tags">
              {(photo.tags || []).map((t) => (
                <span key={t} className="tag">
                  #{t}
                </span>
              ))}
            </div>

            <p className="desc">
              여기는 유저가 업로드한 사진 설명(캡션)이 들어갈 자리.
              <br />
              실제 서비스에서는 DB에서 caption / location / camera 등 메타를 끌고 오면
              “전시 느낌”이 확 살아남.
            </p>

            <a className="open" href={photo.fullUrl} target="_blank" rel="noreferrer">
              Open original →
            </a>
          </aside>
        </div>
      </div>
    </div>
  );
}

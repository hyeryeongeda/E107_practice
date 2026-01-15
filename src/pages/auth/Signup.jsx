import { useMemo, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import "../../styles/auth.css";

export default function Signup() {
  const navigate = useNavigate();
  const { signup } = useAuth();

  // step: 1=유형선택, 2=정보입력
  const [step, setStep] = useState(1);

  // role: "general" | "artist"
  const [role, setRole] = useState("");

  // 공통
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [password2, setPassword2] = useState("");
  const [displayName, setDisplayName] = useState("");

  // 일반 가입자 추가정보(예: 관심 분야)
  const [interests, setInterests] = useState("");

  // 예술업 종사자 추가정보
  const [artistField, setArtistField] = useState("painting"); // painting/photo/design/etc
  const [portfolioUrl, setPortfolioUrl] = useState("");
  const [bio, setBio] = useState("");
  const [snsUrl, setSnsUrl] = useState("");

  const [err, setErr] = useState("");

  const roleLabel = useMemo(() => {
    if (role === "general") return "일반 가입자";
    if (role === "artist") return "예술업 종사자";
    return "";
  }, [role]);

  const goStep2 = () => {
    setErr("");
    if (!role) {
      setErr("가입 유형을 선택해주세요.");
      return;
    }
    setStep(2);
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setErr("");

    try {
      const payload = {
        role,
        email,
        password,
        password2,
        displayName,

        // role별 데이터
        ...(role === "general"
          ? { interests }
          : {
              artistField,
              portfolioUrl,
              bio,
              snsUrl,
            }),
      };

      await signup(payload);
      navigate("/", { replace: true });
    } catch (error) {
      setErr(error.message || "회원가입 실패");
    }
  };

  return (
    <div className="auth">
      <div className="auth__card">
        <h1 className="auth__title">Sign up</h1>

        {step === 1 && (
          <>
            <p className="auth__desc">가입 유형을 선택해주세요.</p>

            <div className="auth__roleGrid">
              <button
                type="button"
                className={`auth__roleBtn ${role === "general" ? "isActive" : ""}`}
                onClick={() => setRole("general")}
              >
                <div className="auth__roleTitle">일반 가입자</div>
                <div className="auth__roleSub">작품 감상 / 좋아요 / 컬렉션</div>
              </button>

              <button
                type="button"
                className={`auth__roleBtn ${role === "artist" ? "isActive" : ""}`}
                onClick={() => setRole("artist")}
              >
                <div className="auth__roleTitle">예술업 종사자</div>
                <div className="auth__roleSub">작품 등록 / 포트폴리오 / 프로필</div>
              </button>
            </div>

            {err && <p className="auth__error">{err}</p>}

            <div className="auth__actions">
              <button className="auth__primary" type="button" onClick={goStep2}>
                다음
              </button>
              <p className="auth__helper">
                이미 계정이 있나요? <Link to="/login">로그인</Link>
              </p>
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <p className="auth__desc">
              가입 유형: <b>{roleLabel}</b>
              <button type="button" className="auth__linkBtn" onClick={() => setStep(1)}>
                (변경)
              </button>
            </p>

            <form className="auth__form" onSubmit={onSubmit}>
              {/* 공통 */}
              <label className="auth__label">
                이메일
                <input className="auth__input" value={email} onChange={(e) => setEmail(e.target.value)} />
              </label>

              <label className="auth__label">
                비밀번호
                <input
                  className="auth__input"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </label>

              <label className="auth__label">
                비밀번호 확인
                <input
                  className="auth__input"
                  type="password"
                  value={password2}
                  onChange={(e) => setPassword2(e.target.value)}
                />
              </label>

              <label className="auth__label">
                닉네임(표시 이름)
                <input
                  className="auth__input"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                />
              </label>

              {/* 역할별 */}
              {role === "general" && (
                <label className="auth__label">
                  관심 분야(선택)
                  <input
                    className="auth__input"
                    value={interests}
                    onChange={(e) => setInterests(e.target.value)}
                    placeholder="예: 사진, 현대미술, 설치미술"
                  />
                </label>
              )}

              {role === "artist" && (
                <>
                  <label className="auth__label">
                    분야
                    <select
                      className="auth__input"
                      value={artistField}
                      onChange={(e) => setArtistField(e.target.value)}
                    >
                      <option value="painting">회화</option>
                      <option value="photo">사진</option>
                      <option value="design">디자인</option>
                      <option value="media">미디어아트</option>
                      <option value="etc">기타</option>
                    </select>
                  </label>

                  <label className="auth__label">
                    포트폴리오 URL(권장)
                    <input
                      className="auth__input"
                      value={portfolioUrl}
                      onChange={(e) => setPortfolioUrl(e.target.value)}
                      placeholder="https://..."
                    />
                  </label>

                  <label className="auth__label">
                    소개(선택)
                    <textarea
                      className="auth__textarea"
                      value={bio}
                      onChange={(e) => setBio(e.target.value)}
                      placeholder="작가 소개 / 작업 노트 등"
                    />
                  </label>

                  <label className="auth__label">
                    SNS/홈페이지(선택)
                    <input
                      className="auth__input"
                      value={snsUrl}
                      onChange={(e) => setSnsUrl(e.target.value)}
                      placeholder="Instagram, Behance 등"
                    />
                  </label>
                </>
              )}

              {err && <p className="auth__error">{err}</p>}

              <button className="auth__primary" type="submit">
                계정 생성
              </button>

              <p className="auth__helper">
                이미 계정이 있나요? <Link to="/login">로그인</Link>
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

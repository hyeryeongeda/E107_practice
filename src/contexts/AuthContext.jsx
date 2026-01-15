import { createContext, useContext, useEffect, useMemo, useState } from "react";

const AuthContext = createContext(null);

const LS_USER_KEY = "hg_user";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem(LS_USER_KEY);
    if (saved) setUser(JSON.parse(saved));
  }, []);

  const login = async ({ email, password }) => {
    // TODO: 나중에 API 붙이면 여기만 바꾸면 됨
    if (!email || !password) throw new Error("이메일/비밀번호를 입력해주세요.");

    const mockUser = { email };
    setUser(mockUser);
    localStorage.setItem(LS_USER_KEY, JSON.stringify(mockUser));
    return mockUser;
  };

  const signup = async (payload) => {
    const { role, email, password, password2, displayName } = payload;

    if (!role) throw new Error("가입 유형이 필요합니다.");
    if (!email || !password) throw new Error("이메일/비밀번호를 입력해주세요.");
    if (password !== password2) throw new Error("비밀번호가 일치하지 않습니다.");
    if (!displayName) throw new Error("닉네임을 입력해주세요.");

    // 역할별 최소 검증(원하면 더 강화)
    if (role === "artist") {
      // portfolioUrl은 선택이지만, 원하면 필수로 바꿀 수 있음
      // if (!payload.portfolioUrl) throw new Error("포트폴리오 URL을 입력해주세요.");
    }

    const mockUser = {
      email,
      displayName,
      role,
      profile: role === "general"
        ? { interests: payload.interests || "" }
        : {
            artistField: payload.artistField,
            portfolioUrl: payload.portfolioUrl || "",
            bio: payload.bio || "",
            snsUrl: payload.snsUrl || "",
          },
    };

    setUser(mockUser);
    localStorage.setItem(LS_USER_KEY, JSON.stringify(mockUser));
    return mockUser;
  };


  const logout = () => {
    setUser(null);
    localStorage.removeItem(LS_USER_KEY);
  };

  const value = useMemo(() => ({ user, login, signup, logout }), [user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth는 AuthProvider 안에서만 사용 가능");
  return ctx;
}

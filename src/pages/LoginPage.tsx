import { useState } from "react";
import { Link, useNavigate } from "react-router";
import AppShell from "../components/layout/AppShell";
import BrandHeader from "../components/layout/BrandHeader";
import SurfaceCard from "../components/ui/SurfaceCard";

type AuthResponse = {
  user: {
    id: number;
    email: string;
    nickname: string;
    created_at: string;
  };
  tokens: {
    access_token: string;
    refresh_token: string;
    token_type: string;
  };
};

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "/api/v1";

export default function LoginPage() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      alert("이메일과 비밀번호를 입력해주세요.");
      return;
    }

    try {
      setIsSubmitting(true);

      const res = await fetch(`${API_BASE_URL}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email.trim(),
          password: password.trim(),
        }),
      });

      if (!res.ok) {
        throw new Error("로그인에 실패했습니다.");
      }

      const data: AuthResponse = await res.json();

      localStorage.setItem("access_token", data.tokens.access_token);
      localStorage.setItem("refresh_token", data.tokens.refresh_token);
      localStorage.setItem(
        "s-exchange-user",
        JSON.stringify({
          id: data.user.id,
          email: data.user.email,
          nickname: data.user.nickname,
          created_at: data.user.created_at,
          isLoggedIn: true,
        }),
      );

      navigate("/home", { replace: true });
    } catch (error) {
      console.error(error);
      alert("로그인에 실패했습니다. 이메일과 비밀번호를 확인해주세요.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AppShell>
      <BrandHeader />

      <div className="flex min-h-[78vh] items-center">
        <SurfaceCard className="w-full px-7 py-8">
          <div className="mb-8">
            <h2 className="text-center text-[34px] font-semibold tracking-[-0.03em] text-white">
              로그인
            </h2>
            <p className="mt-2 text-center text-sm text-white/45">
              오늘의 시장 흐름과 추천 종목을 확인해보세요
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="email"
              placeholder="이메일을 입력하세요"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={isSubmitting}
              className="h-[58px] w-full rounded-full border border-white/10 bg-white/[0.04] px-6 text-[16px] text-white transition outline-none placeholder:text-white/50 focus:border-white/25 focus:bg-white/[0.06] disabled:opacity-60"
            />

            <input
              type="password"
              placeholder="비밀번호를 입력하세요"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={isSubmitting}
              className="h-[58px] w-full rounded-full border border-white/10 bg-white/[0.04] px-6 text-[16px] text-white transition outline-none placeholder:text-white/50 focus:border-white/25 focus:bg-white/[0.06] disabled:opacity-60"
            />

            <div className="pt-5">
              <button
                type="submit"
                disabled={isSubmitting}
                className="h-[54px] w-full rounded-full bg-[#ff7a1a] text-[18px] font-medium text-white shadow-[0_10px_30px_rgba(255,122,26,0.28)] disabled:opacity-60"
              >
                {isSubmitting ? "로그인 중..." : "로그인"}
              </button>
            </div>

            <p className="pt-2 text-center text-sm text-white/55">
              아직 계정이 없나요?{" "}
              <Link
                to="/signup"
                className="font-medium text-[#ff7a1a] transition hover:opacity-90"
              >
                회원가입
              </Link>
            </p>
          </form>
        </SurfaceCard>
      </div>
    </AppShell>
  );
}

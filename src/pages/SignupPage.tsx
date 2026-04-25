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

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  "https://ai-fund-manager-608360931735.asia-northeast3.run.app/api/v1";

export default function SignupPage() {
  const navigate = useNavigate();

  const [nickname, setNickname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSignup = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (
      !nickname.trim() ||
      !email.trim() ||
      !password.trim() ||
      !confirmPassword.trim()
    ) {
      alert("모든 항목을 입력해주세요.");
      return;
    }

    if (password !== confirmPassword) {
      alert("비밀번호가 일치하지 않습니다.");
      return;
    }

    try {
      setIsSubmitting(true);

      const res = await fetch(`${API_BASE_URL}/auth/signup`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email.trim(),
          password: password.trim(),
          nickname: nickname.trim(),
        }),
      });

      if (!res.ok) {
        const errorText = await res.text();
        console.error("Signup error:", res.status, errorText);
        throw new Error("회원가입에 실패했습니다.");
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
      alert("회원가입에 실패했습니다. 입력값을 다시 확인해주세요.");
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
              회원가입
            </h2>
            <p className="mt-2 text-center text-sm text-white/45">
              S-Exchange 계정을 만들고 추천 서비스를 시작하세요
            </p>
          </div>

          <form onSubmit={handleSignup} className="space-y-4">
            <input
              type="text"
              placeholder="닉네임"
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              disabled={isSubmitting}
              className="h-[58px] w-full rounded-full border border-white/10 bg-white/[0.04] px-6 text-[16px] text-white transition outline-none placeholder:text-white/50 focus:border-white/25 focus:bg-white/[0.06] disabled:opacity-60"
            />

            <input
              type="email"
              placeholder="이메일"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={isSubmitting}
              className="h-[58px] w-full rounded-full border border-white/10 bg-white/[0.04] px-6 text-[16px] text-white transition outline-none placeholder:text-white/50 focus:border-white/25 focus:bg-white/[0.06] disabled:opacity-60"
            />

            <input
              type="password"
              placeholder="비밀번호"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={isSubmitting}
              className="h-[58px] w-full rounded-full border border-white/10 bg-white/[0.04] px-6 text-[16px] text-white transition outline-none placeholder:text-white/50 focus:border-white/25 focus:bg-white/[0.06] disabled:opacity-60"
            />

            <input
              type="password"
              placeholder="비밀번호 다시 입력"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              disabled={isSubmitting}
              className="h-[58px] w-full rounded-full border border-white/10 bg-white/[0.04] px-6 text-[16px] text-white transition outline-none placeholder:text-white/50 focus:border-white/25 focus:bg-white/[0.06] disabled:opacity-60"
            />

            <button
              type="submit"
              disabled={isSubmitting}
              className="h-[54px] w-full rounded-full bg-[#ff7a1a] text-[18px] font-medium text-white disabled:opacity-60"
            >
              {isSubmitting ? "가입 중..." : "가입하기"}
            </button>

            <p className="pt-2 text-center text-sm text-white/55">
              이미 계정이 있나요?{" "}
              <Link
                to="/"
                className="font-medium text-[#ff7a1a] transition hover:opacity-90"
              >
                로그인
              </Link>
            </p>
          </form>
        </SurfaceCard>
      </div>
    </AppShell>
  );
}

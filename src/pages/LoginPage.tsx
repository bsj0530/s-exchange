import { useState } from "react";
import { Link, useNavigate } from "react-router";
import AppShell from "../components/layout/AppShell";
import BrandHeader from "../components/layout/BrandHeader";
import PrimaryButton from "../components/ui/PrimaryButton";
import SurfaceCard from "../components/ui/SurfaceCard";

export default function LoginPage() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      alert("이메일과 비밀번호를 입력해주세요.");
      return;
    }

    localStorage.setItem(
      "s-exchange-user",
      JSON.stringify({
        email,
        isLoggedIn: true,
      }),
    );

    navigate("/home", { replace: true });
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
              className="h-[58px] w-full rounded-full border border-white/10 bg-white/[0.04] px-6 text-[16px] text-white transition outline-none placeholder:text-white/50 focus:border-white/25 focus:bg-white/[0.06]"
            />

            <input
              type="password"
              placeholder="비밀번호를 입력하세요"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="h-[58px] w-full rounded-full border border-white/10 bg-white/[0.04] px-6 text-[16px] text-white transition outline-none placeholder:text-white/50 focus:border-white/25 focus:bg-white/[0.06]"
            />

            <div className="pt-5">
              <button
                type="submit"
                className="h-[54px] w-full rounded-full bg-[#ff7a1a] text-[18px] font-medium text-white shadow-[0_10px_30px_rgba(255,122,26,0.28)]"
              >
                로그인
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

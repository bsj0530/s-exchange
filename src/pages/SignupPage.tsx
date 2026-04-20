import { useState } from "react";
import { Link, useNavigate } from "react-router";
import AppShell from "../components/layout/AppShell";
import BrandHeader from "../components/layout/BrandHeader";
import PrimaryButton from "../components/ui/PrimaryButton";
import SurfaceCard from "../components/ui/SurfaceCard";

export default function SignupPage() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSignup = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email.trim() || !password.trim() || !confirmPassword.trim()) {
      alert("모든 항목을 입력해주세요.");
      return;
    }

    if (password !== confirmPassword) {
      alert("비밀번호가 일치하지 않습니다.");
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
              회원가입
            </h2>
            <p className="mt-2 text-center text-sm text-white/45">
              S-Exchange 계정을 만들고 추천 서비스를 시작하세요
            </p>
          </div>

          <form onSubmit={handleSignup} className="space-y-4">
            <input
              type="email"
              placeholder="이메일"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-[58px] w-full rounded-full border border-white/10 bg-white/[0.04] px-6 text-[16px] text-white transition outline-none placeholder:text-white/50 focus:border-white/25 focus:bg-white/[0.06]"
            />

            <input
              type="password"
              placeholder="비밀번호"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="h-[58px] w-full rounded-full border border-white/10 bg-white/[0.04] px-6 text-[16px] text-white transition outline-none placeholder:text-white/50 focus:border-white/25 focus:bg-white/[0.06]"
            />

            <input
              type="password"
              placeholder="비밀번호 다시 입력"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="h-[58px] w-full rounded-full border border-white/10 bg-white/[0.04] px-6 text-[16px] text-white transition outline-none placeholder:text-white/50 focus:border-white/25 focus:bg-white/[0.06]"
            />

            <button
              type="submit"
              className="h-[54px] w-full rounded-full bg-[#ff7a1a] text-[18px] font-medium text-white"
            >
              가입하기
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

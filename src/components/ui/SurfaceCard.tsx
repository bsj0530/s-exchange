import type { ReactNode } from "react";

interface SurfaceCardProps {
  children: ReactNode;
  className?: string;
}

export default function SurfaceCard({
  children,
  className = "",
}: SurfaceCardProps) {
  return (
    <div
      className={`rounded-[30px] border border-white/5 bg-[#161c21]/95 bg-[linear-gradient(180deg,rgba(255,255,255,0.03),rgba(255,255,255,0.015))] shadow-[0_20px_50px_rgba(0,0,0,0.28)] backdrop-blur-sm ${className}`}
    >
      {children}
    </div>
  );
}

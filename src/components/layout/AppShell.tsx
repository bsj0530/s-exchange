import type { ReactNode } from "react";

interface AppShellProps {
  children: ReactNode;
}

export default function AppShell({ children }: AppShellProps) {
  return (
    <div className="min-h-screen bg-[#0d1113] text-white">
      <div
        className="mx-auto min-h-screen w-full max-w-md px-5 pb-8"
        style={{
          paddingTop: "env(safe-area-inset-top)",
        }}
      >
        {children}
      </div>
    </div>
  );
}

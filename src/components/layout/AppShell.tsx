import type { ReactNode } from "react";

interface AppShellProps {
  children: ReactNode;
}

export default function AppShell({ children }: AppShellProps) {
  return (
    <div className="min-h-screen bg-[#0d1113] text-white">
      <div className="mx-auto min-h-screen w-full max-w-md px-5 pt-5 pb-8">
        {children}
      </div>
    </div>
  );
}

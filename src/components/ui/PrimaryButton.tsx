import type { ButtonHTMLAttributes } from "react";

type PrimaryButtonProps = ButtonHTMLAttributes<HTMLButtonElement>;

export default function PrimaryButton({
  children,
  className = "",
  ...props
}: PrimaryButtonProps) {
  return (
    <button
      {...props}
      className={`h-[54px] w-full rounded-full bg-[#ff7a1a] text-[18px] font-medium text-white ${className}`}
    >
      {children}
    </button>
  );
}

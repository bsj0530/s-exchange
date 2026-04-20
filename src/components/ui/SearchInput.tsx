interface SearchInputProps {
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
}

export default function SearchInput({
  value = "",
  onChange,
  placeholder = "원하는 종목을 검색해보세요",
}: SearchInputProps) {
  return (
    <input
      type="text"
      value={value}
      onChange={(e) => onChange?.(e.target.value)}
      placeholder={placeholder}
      className="h-[52px] w-full rounded-full border border-white/20 bg-white/[0.02] px-6 text-[15px] text-white transition outline-none placeholder:text-white/55 focus:border-white/35 focus:bg-white/[0.04]"
    />
  );
}

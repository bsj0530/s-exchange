export default function SearchBar() {
  return (
    <div className="flex items-center gap-3">
      <div className="h-8 w-8 rounded-full bg-white/30" />

      <input
        placeholder="원하는 종목을 검색해보세요"
        className="h-10 w-full rounded-full border border-white/30 bg-transparent px-5 text-sm text-white outline-none placeholder:text-white/70"
      />
    </div>
  );
}

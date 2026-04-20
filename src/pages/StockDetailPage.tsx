import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router";
import AppShell from "../components/layout/AppShell";
import SearchInput from "../components/ui/SearchInput";
import SurfaceCard from "../components/ui/SurfaceCard";
import UserAvatarButton from "../components/ui/UserAvatarButton";
import { stockService } from "../features/stock/api/stock.service";
import type { Stock, StockDetail } from "../features/stock/model/stock.types";

export default function StockDetailPage() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [detail, setDetail] = useState<StockDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);
  const [searchKeyword, setSearchKeyword] = useState("");
  const [searchResults, setSearchResults] = useState<Stock[]>([]);

  useEffect(() => {
    const fetchDetail = async () => {
      if (!id) {
        navigate("/home");
        return;
      }

      try {
        const result = await stockService.getStockDetailById(Number(id));

        if (!result) {
          navigate("/home");
          return;
        }

        setDetail(result);
        setIsFavorite(stockService.isFavorite(result.id));
      } finally {
        setLoading(false);
      }
    };

    fetchDetail();
  }, [id, navigate]);

  useEffect(() => {
    const runSearch = async () => {
      if (!searchKeyword.trim()) {
        setSearchResults([]);
        return;
      }

      const results = await stockService.searchStocks(searchKeyword);
      setSearchResults(results);
    };

    runSearch();
  }, [searchKeyword]);

  const groupedSections = useMemo(() => {
    if (!detail) return [];

    const groups = [];
    for (let i = 0; i < detail.sections.length; i += 2) {
      groups.push(detail.sections.slice(i, i + 2));
    }
    return groups;
  }, [detail]);

  const handleToggleFavorite = () => {
    if (!detail) return;
    const updated = stockService.toggleFavorite(detail.id);
    setIsFavorite(updated.includes(detail.id));
  };

  if (loading) {
    return (
      <AppShell>
        <div className="flex min-h-screen items-center justify-center">
          <div className="text-[34px] font-semibold tracking-[-0.03em] text-white">
            S-Exchange
          </div>
        </div>
      </AppShell>
    );
  }

  if (!detail) {
    return null;
  }

  return (
    <AppShell>
      <div className="mb-5 flex items-center gap-3">
        <UserAvatarButton onClick={() => navigate("/profile")} />
        <SearchInput value={searchKeyword} onChange={setSearchKeyword} />
      </div>

      <div className="mb-6 h-px bg-white/8" />

      {searchKeyword.trim() && (
        <section className="mb-6">
          <SurfaceCard className="px-4 py-4">
            {searchResults.length === 0 ? (
              <p className="px-2 py-2 text-sm text-white/50">검색 결과 없음</p>
            ) : (
              <ul className="space-y-1">
                {searchResults.map((stock) => (
                  <li key={stock.id}>
                    <button
                      type="button"
                      onClick={() => navigate(`/stock/${stock.id}`)}
                      className="flex w-full items-center justify-between rounded-2xl px-3 py-3 text-left transition hover:bg-white/[0.03] active:bg-white/[0.05]"
                    >
                      <span className="text-[18px] font-medium text-white/92">
                        {stock.name}
                      </span>
                      <span className="text-[18px] font-semibold text-[#ff4d43]">
                        {stock.score}%
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </SurfaceCard>
        </section>
      )}

      <div className="mb-6 flex items-end justify-between">
        <div>
          <p className="mb-1 text-sm text-white/45">분석 상세</p>
          <h1 className="text-[32px] font-semibold tracking-[-0.04em] text-white">
            {detail.name}
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleToggleFavorite}
            className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-white transition hover:bg-white/[0.06]"
          >
            {isFavorite ? "★ 즐겨찾기" : "☆ 즐겨찾기"}
          </button>

          <span className="text-[34px] font-semibold tracking-[-0.04em] text-[#ff4d43]">
            {detail.score}%
          </span>
        </div>
      </div>

      <div className="mb-5">
        <button
          type="button"
          onClick={() => navigate("/home")}
          className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-white/70 transition hover:bg-white/[0.06]"
        >
          홈으로
        </button>
      </div>

      <div className="space-y-5">
        {groupedSections.map((group, index) => (
          <SurfaceCard key={index} className="px-5 py-5">
            <p className="mb-5 text-[15px] font-semibold text-white/88">
              주요 키워드
            </p>

            <div
              className={`grid gap-8 ${
                group.length === 1 ? "grid-cols-1" : "grid-cols-2"
              }`}
            >
              {group.map((section) => (
                <div key={section.source}>
                  <h2 className="mb-4 text-[26px] font-medium tracking-[-0.03em] text-[#ff8a33]">
                    {section.source}
                  </h2>

                  <ul className="space-y-3">
                    {section.keywords.map((keyword) => (
                      <li
                        key={`${section.source}-${keyword.name}`}
                        className="flex items-center justify-between gap-3 rounded-xl px-2 py-1.5 transition hover:bg-white/[0.02]"
                      >
                        <span className="text-[17px] text-white/88">
                          {keyword.name}
                        </span>
                        <span className="text-[17px] font-medium text-white/72">
                          {keyword.percent}%
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </SurfaceCard>
        ))}
      </div>
    </AppShell>
  );
}

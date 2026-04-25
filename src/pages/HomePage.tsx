import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import AppShell from "../components/layout/AppShell";
import SearchInput from "../components/ui/SearchInput";
import SectionTitle from "../components/ui/SectionTitle";
import SurfaceCard from "../components/ui/SurfaceCard";
import UserAvatarButton from "../components/ui/UserAvatarButton";

type Stock = {
  id: number;
  symbol: string;
  name: string;
  sector: string;
  current_price: number;
  rank_score: number | null;
  trending_rank: number | null;
};

type HomeResponse = {
  top_stocks: Stock[];
  recommended: Stock[];
};

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "/api/v1";

export default function HomePage() {
  const navigate = useNavigate();

  const [topStocks, setTopStocks] = useState<Stock[]>([]);
  const [recommendations, setRecommendations] = useState<Stock[]>([]);
  const [searchKeyword, setSearchKeyword] = useState("");
  const [searchResults, setSearchResults] = useState<Stock[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHome = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/home`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("access_token")}`,
          },
        });

        if (!res.ok) {
          const errorText = await res.text();
          console.error("Home API error:", res.status, errorText);
          throw new Error("홈 데이터 로드 실패");
        }

        const data: HomeResponse = await res.json();

        console.log("Home API data:", data);

        setTopStocks(data.top_stocks ?? []);
        setRecommendations(data.recommended ?? []);
      } catch (error) {
        console.error(error);
        setTopStocks([]);
        setRecommendations([]);
      } finally {
        setLoading(false);
      }
    };

    fetchHome();
  }, []);

  useEffect(() => {
    if (!searchKeyword.trim()) {
      setSearchResults([]);
      return;
    }

    const keyword = searchKeyword.trim().toLowerCase();

    const mergedStocks = [...topStocks, ...recommendations];

    const uniqueStocks = Array.from(
      new Map(mergedStocks.map((stock) => [stock.symbol, stock])).values(),
    );

    const results = uniqueStocks.filter(
      (stock) =>
        stock.name.toLowerCase().includes(keyword) ||
        stock.symbol.toLowerCase().includes(keyword) ||
        stock.sector.toLowerCase().includes(keyword),
    );

    setSearchResults(results);
  }, [searchKeyword, topStocks, recommendations]);

  const handleStockClick = (symbol: string) => {
    navigate(`/stock/${symbol}`);
  };

  const getScore = (stock: Stock) => {
    return stock.rank_score ?? stock.trending_rank ?? 0;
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

  return (
    <AppShell>
      <div className="mb-5 flex items-center gap-3">
        <UserAvatarButton onClick={() => navigate("/profile")} />
        <SearchInput value={searchKeyword} onChange={setSearchKeyword} />
      </div>

      <div className="mb-6 h-px bg-white/8" />

      {searchKeyword.trim() && (
        <section className="mb-7">
          <SectionTitle title="검색 결과" />

          <SurfaceCard className="px-4 py-4">
            {searchResults.length === 0 ? (
              <p className="px-2 py-2 text-sm text-white/50">검색 결과 없음</p>
            ) : (
              <ul className="space-y-1">
                {searchResults.map((stock) => (
                  <li key={stock.symbol}>
                    <button
                      type="button"
                      onClick={() => handleStockClick(stock.symbol)}
                      className="flex w-full items-center justify-between rounded-2xl px-3 py-3 text-left transition hover:bg-white/[0.03] active:bg-white/[0.05]"
                    >
                      <span className="text-[20px] font-medium tracking-[-0.03em] text-white/92">
                        {stock.name} ({stock.symbol})
                      </span>
                      <span className="text-[20px] font-semibold tracking-[-0.03em] text-[#ff4d43]">
                        {getScore(stock)}%
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </SurfaceCard>
        </section>
      )}

      <section className="mb-7">
        <SectionTitle title="오늘의 TOP 10" />

        <SurfaceCard className="px-5 py-5">
          {topStocks.length === 0 ? (
            <p className="px-2 py-2 text-sm text-white/50">
              TOP 종목 데이터가 없습니다.
            </p>
          ) : (
            <ul className="space-y-1">
              {topStocks.map((stock, index) => (
                <li key={stock.symbol}>
                  <button
                    type="button"
                    onClick={() => handleStockClick(stock.symbol)}
                    className="flex w-full items-center justify-between rounded-2xl px-3 py-3 text-left transition hover:bg-white/[0.03] active:bg-white/[0.05]"
                  >
                    <span className="text-[22px] font-medium tracking-[-0.03em] text-white/92">
                      {index + 1}. {stock.name} ({stock.symbol})
                    </span>
                    <span className="text-[22px] font-semibold tracking-[-0.03em] text-[#ff4d43]">
                      {getScore(stock)}%
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </SurfaceCard>
      </section>

      <section>
        <SectionTitle title="오늘의 추천" />

        {recommendations.length === 0 ? (
          <SurfaceCard className="px-5 py-5">
            <p className="text-sm text-white/50">
              추천 종목 데이터가 없습니다.
            </p>
          </SurfaceCard>
        ) : (
          <div className="space-y-4">
            {recommendations.map((item) => (
              <button
                key={item.symbol}
                type="button"
                className="block w-full text-left"
                onClick={() => navigate(`/stock/${item.symbol}`)}
              >
                <SurfaceCard className="px-5 py-5 transition hover:bg-[#1a2127]">
                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="text-[24px] font-medium tracking-[-0.03em] text-white">
                      {item.name} ({item.symbol})
                    </h3>
                    <span className="text-[24px] font-semibold text-[#ff4d43]">
                      {getScore(item)}%
                    </span>
                  </div>

                  <p className="text-[15px] leading-7 text-[#ff8a33]">
                    {item.sector} · ${item.current_price}
                  </p>
                </SurfaceCard>
              </button>
            ))}
          </div>
        )}
      </section>
    </AppShell>
  );
}

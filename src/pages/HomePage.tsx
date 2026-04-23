import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import AppShell from "../components/layout/AppShell";
import SearchInput from "../components/ui/SearchInput";
import SectionTitle from "../components/ui/SectionTitle";
import SurfaceCard from "../components/ui/SurfaceCard";
import UserAvatarButton from "../components/ui/UserAvatarButton";
import { stockService } from "../features/stock/api/stock.service";
import type {
  Recommendation,
  Stock,
} from "../features/stock/model/stock.types";

export default function HomePage() {
  const navigate = useNavigate();

  const [topStocks, setTopStocks] = useState<Stock[]>([]);
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [searchKeyword, setSearchKeyword] = useState("");
  const [searchResults, setSearchResults] = useState<Stock[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [top, reco] = await Promise.all([
          stockService.getTopStocks(),
          stockService.getRecommendations(),
        ]);

        setTopStocks(top);
        setRecommendations(reco);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    const runSearch = async () => {
      try {
        if (!searchKeyword.trim()) {
          setSearchResults([]);
          return;
        }

        const results = await stockService.searchStocks(searchKeyword);
        setSearchResults(results);
      } catch (error) {
        console.error(error);
        setSearchResults([]);
      }
    };

    runSearch();
  }, [searchKeyword]);

  const handleStockClick = (symbol: string) => {
    navigate(`/stock/${symbol}`);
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

      <section className="mb-7">
        <SectionTitle title="오늘의 TOP 10" />

        <SurfaceCard className="px-5 py-5">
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
                    {stock.score}%
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </SurfaceCard>
      </section>

      <section>
        <SectionTitle title="오늘의 추천" />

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
                    {item.score}%
                  </span>
                </div>

                <p className="text-[15px] leading-7 text-[#ff8a33]">
                  {item.reason}
                </p>
              </SurfaceCard>
            </button>
          ))}
        </div>
      </section>
    </AppShell>
  );
}

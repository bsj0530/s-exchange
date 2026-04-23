import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import AppShell from "../components/layout/AppShell";
import SearchInput from "../components/ui/SearchInput";
import SectionTitle from "../components/ui/SectionTitle";
import SurfaceCard from "../components/ui/SurfaceCard";
import UserAvatarButton from "../components/ui/UserAvatarButton";
import { stockService } from "../features/stock/api/stock.service";
import type { Stock } from "../features/stock/model/stock.types";

export default function ProfilePage() {
  const navigate = useNavigate();

  const [favorites, setFavorites] = useState<Stock[]>([]);
  const [searchKeyword, setSearchKeyword] = useState("");
  const [searchResults, setSearchResults] = useState<Stock[]>([]);
  const [loading, setLoading] = useState(true);

  const refreshFavorites = async () => {
    try {
      const data = await stockService.getFavoriteStocks();
      setFavorites(data);
    } catch (e) {
      console.error(e);
      setFavorites([]);
    }
  };

  useEffect(() => {
    const init = async () => {
      await refreshFavorites();
      setLoading(false);
    };
    init();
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
      } catch (e) {
        console.error(e);
        setSearchResults([]);
      }
    };

    runSearch();
  }, [searchKeyword]);

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    localStorage.removeItem("s-exchange-user");
    navigate("/");
  };

  const handleRemoveFavorite = async (symbol: string) => {
    try {
      await stockService.toggleFavorite(symbol);
      await refreshFavorites();
    } catch (e) {
      console.error(e);
    }
  };

  const handleStockClick = (symbol: string) => {
    navigate(`/stock/${symbol}`);
  };

  if (loading) {
    return (
      <AppShell>
        <div className="flex min-h-screen items-center justify-center text-white">
          로딩 중...
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="mb-5 flex items-center gap-3">
        <UserAvatarButton onClick={() => navigate("/home")} />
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
                      className="flex w-full items-center justify-between rounded-2xl px-3 py-3 text-left transition hover:bg-white/[0.03]"
                    >
                      <span className="text-[20px] font-medium text-white/92">
                        {stock.name} ({stock.symbol})
                      </span>
                      <span className="text-[20px] font-semibold text-[#ff4d43]">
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
        <SectionTitle
          title="내 즐겨찾기"
          rightSlot={
            <button
              type="button"
              onClick={() => navigate("/home")}
              className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-white/55 transition hover:bg-white/[0.06]"
            >
              홈
            </button>
          }
        />

        <SurfaceCard className="px-4 py-4">
          {favorites.length === 0 ? (
            <p className="px-2 py-2 text-sm text-white/50">
              아직 추가한 즐겨찾기가 없습니다.
            </p>
          ) : (
            <ul className="space-y-2">
              {favorites.map((stock) => (
                <li key={stock.symbol} className="rounded-2xl px-2 py-2">
                  <div className="flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => handleStockClick(stock.symbol)}
                      className="flex flex-1 items-center justify-between rounded-2xl px-3 py-3 text-left transition hover:bg-white/[0.03]"
                    >
                      <span className="text-[20px] font-medium text-white/92">
                        {stock.name} ({stock.symbol})
                      </span>
                      <span className="text-[20px] font-semibold text-[#ff4d43]">
                        {stock.score}%
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleRemoveFavorite(stock.symbol)}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-white/65 transition hover:bg-white/[0.06]"
                    >
                      제거
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </SurfaceCard>
      </section>

      <button
        type="button"
        onClick={handleLogout}
        className="h-[52px] w-full rounded-full bg-[#ff7a1a] text-[17px] font-medium text-white shadow-[0_10px_30px_rgba(255,122,26,0.28)]"
      >
        로그아웃
      </button>
    </AppShell>
  );
}

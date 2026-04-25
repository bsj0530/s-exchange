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

type SavedStockItem = {
  id: number;
  stock: Stock;
};

type MeResponse = {
  id: number;
  email: string;
  nickname: string;
  created_at: string;
};

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "/api/v1";

export default function ProfilePage() {
  const navigate = useNavigate();

  const [me, setMe] = useState<MeResponse | null>(null);
  const [favorites, setFavorites] = useState<SavedStockItem[]>([]);
  const [searchKeyword, setSearchKeyword] = useState("");
  const [searchResults, setSearchResults] = useState<Stock[]>([]);
  const [loading, setLoading] = useState(true);

  const getAuthHeaders = () => ({
    "Content-Type": "application/json",
    Authorization: `Bearer ${localStorage.getItem("access_token")}`,
  });

  const refreshFavorites = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/me/saved-stocks`, {
        method: "GET",
        headers: getAuthHeaders(),
      });

      const data = await res.json();

      console.log("GET saved-stocks status:", res.status);
      console.log("GET saved-stocks data:", data);

      if (!res.ok) {
        throw new Error("즐겨찾기 조회 실패");
      }

      setFavorites(Array.isArray(data) ? data : []);
    } catch (e) {
      console.error(e);
      setFavorites([]);
    }
  };

  useEffect(() => {
    const init = async () => {
      try {
        const meRes = await fetch(`${API_BASE_URL}/me`, {
          method: "GET",
          headers: getAuthHeaders(),
        });

        const meData = await meRes.json();

        console.log("GET me status:", meRes.status);
        console.log("GET me data:", meData);

        if (!meRes.ok) {
          throw new Error("내 정보 조회 실패");
        }

        setMe(meData);

        await refreshFavorites();
      } catch (e) {
        console.error(e);
        navigate("/", { replace: true });
      } finally {
        setLoading(false);
      }
    };

    init();
  }, [navigate]);

  useEffect(() => {
    if (!searchKeyword.trim()) {
      setSearchResults([]);
      return;
    }

    const keyword = searchKeyword.trim().toLowerCase();

    const results = favorites
      .map((item) => item.stock)
      .filter(
        (stock) =>
          stock.name.toLowerCase().includes(keyword) ||
          stock.symbol.toLowerCase().includes(keyword) ||
          stock.sector.toLowerCase().includes(keyword),
      );

    setSearchResults(results);
  }, [searchKeyword, favorites]);

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    localStorage.removeItem("s-exchange-user");
    navigate("/");
  };

  const handleRemoveFavorite = async (symbol: string) => {
    try {
      const res = await fetch(`${API_BASE_URL}/me/saved-stocks/${symbol}`, {
        method: "DELETE",
        headers: getAuthHeaders(),
      });

      console.log("DELETE saved-stock status:", res.status);

      if (!res.ok && res.status !== 204) {
        const errorText = await res.text();
        console.error("Delete saved stock error:", res.status, errorText);
        throw new Error("즐겨찾기 삭제 실패");
      }

      await refreshFavorites();
    } catch (e) {
      console.error(e);
      alert("즐겨찾기 삭제에 실패했습니다.");
    }
  };

  const handleStockClick = (symbol: string) => {
    navigate(`/stock/${symbol}`);
  };

  const getScore = (stock: Stock) => {
    return stock.rank_score ?? stock.trending_rank ?? 0;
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

      {me && (
        <SurfaceCard className="mb-6 px-5 py-5">
          <p className="text-sm text-white/45">내 정보</p>
          <h2 className="mt-1 text-[26px] font-semibold text-white">
            {me.nickname}
          </h2>
          <p className="mt-1 text-sm text-white/55">{me.email}</p>
        </SurfaceCard>
      )}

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
              {favorites.map((item) => {
                const stock = item.stock;

                return (
                  <li key={item.id} className="rounded-2xl px-2 py-2">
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
                          {getScore(stock)}%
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
                );
              })}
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

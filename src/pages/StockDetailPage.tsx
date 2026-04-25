import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import AppShell from "../components/layout/AppShell";
import SearchInput from "../components/ui/SearchInput";
import SurfaceCard from "../components/ui/SurfaceCard";
import UserAvatarButton from "../components/ui/UserAvatarButton";

type Keyword = {
  keyword: string;
  score: number;
  mention_count: number;
};

type StockDetail = {
  id: number;
  symbol: string;
  name: string;
  exchange: string;
  sector: string;
  description: string;
  current_price: number;
  market_cap: number;
  keywords: Keyword[];
};

type SavedStockItem = {
  id: number;
  stock: {
    symbol: string;
  };
};

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "/api/v1";

export default function StockDetailPage() {
  const navigate = useNavigate();
  const { symbol } = useParams<{ symbol: string }>();

  const [detail, setDetail] = useState<StockDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);
  const [searchKeyword, setSearchKeyword] = useState("");

  const getAuthHeaders = () => ({
    "Content-Type": "application/json",
    Authorization: `Bearer ${localStorage.getItem("access_token")}`,
  });

  useEffect(() => {
    const fetchDetail = async () => {
      if (!symbol) {
        navigate("/home", { replace: true });
        return;
      }

      try {
        const res = await fetch(`${API_BASE_URL}/stocks/${symbol}`, {
          method: "GET",
          headers: getAuthHeaders(),
        });

        if (!res.ok) {
          const errorText = await res.text();
          console.error("Stock detail API error:", res.status, errorText);
          throw new Error("종목 상세 조회 실패");
        }

        const data: StockDetail = await res.json();
        console.log("Stock detail data:", data);

        setDetail(data);

        const savedRes = await fetch(`${API_BASE_URL}/me/saved-stocks`, {
          method: "GET",
          headers: getAuthHeaders(),
        });

        if (savedRes.ok) {
          const savedData: SavedStockItem[] = await savedRes.json();
          console.log("GET saved-stocks in detail:", savedData);

          setIsFavorite(
            savedData.some((item) => item.stock.symbol === data.symbol),
          );
        }
      } catch (error) {
        console.error(error);
        navigate("/home", { replace: true });
      } finally {
        setLoading(false);
      }
    };

    fetchDetail();
  }, [symbol, navigate]);

  const handleToggleFavorite = async () => {
    if (!detail) return;

    try {
      if (isFavorite) {
        const res = await fetch(
          `${API_BASE_URL}/me/saved-stocks/${detail.symbol}`,
          {
            method: "DELETE",
            headers: getAuthHeaders(),
          },
        );

        console.log("DELETE saved-stock status:", res.status);

        if (!res.ok && res.status !== 204) {
          const errorText = await res.text();
          console.error("Delete favorite error:", res.status, errorText);
          throw new Error("즐겨찾기 삭제 실패");
        }

        setIsFavorite(false);
        return;
      }

      const res = await fetch(`${API_BASE_URL}/me/saved-stocks`, {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify({
          symbol: detail.symbol,
        }),
      });

      const data = await res.json();

      console.log("POST saved-stock status:", res.status);
      console.log("POST saved-stock data:", data);

      if (!res.ok) {
        throw new Error("즐겨찾기 추가 실패");
      }

      setIsFavorite(true);
    } catch (error) {
      console.error(error);
      alert("즐겨찾기 처리에 실패했습니다.");
    }
  };

  const formatMarketCap = (value: number) => {
    if (value >= 1_000_000_000_000) {
      return `$${(value / 1_000_000_000_000).toFixed(2)}T`;
    }

    if (value >= 1_000_000_000) {
      return `$${(value / 1_000_000_000).toFixed(2)}B`;
    }

    return `$${value.toLocaleString()}`;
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

      <div className="mb-6 flex items-end justify-between">
        <div>
          <p className="mb-1 text-sm text-white/45">
            {detail.exchange} · {detail.sector}
          </p>
          <h1 className="text-[32px] font-semibold tracking-[-0.04em] text-white">
            {detail.name} ({detail.symbol})
          </h1>
        </div>

        <button
          type="button"
          onClick={handleToggleFavorite}
          className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-white transition hover:bg-white/[0.06]"
        >
          {isFavorite ? "★ 즐겨찾기" : "☆ 즐겨찾기"}
        </button>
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

      <SurfaceCard className="mb-5 px-5 py-5">
        <p className="mb-2 text-sm text-white/45">현재가</p>
        <p className="text-[34px] font-semibold text-[#ff4d43]">
          ${detail.current_price.toLocaleString()}
        </p>

        <div className="mt-5 grid grid-cols-2 gap-4">
          <div>
            <p className="mb-1 text-sm text-white/45">시가총액</p>
            <p className="text-[18px] font-medium text-white">
              {formatMarketCap(detail.market_cap)}
            </p>
          </div>

          <div>
            <p className="mb-1 text-sm text-white/45">거래소</p>
            <p className="text-[18px] font-medium text-white">
              {detail.exchange}
            </p>
          </div>
        </div>
      </SurfaceCard>

      <SurfaceCard className="mb-5 px-5 py-5">
        <p className="mb-3 text-[15px] font-semibold text-white/88">
          기업 설명
        </p>
        <p className="text-[15px] leading-7 text-white/65">
          {detail.description}
        </p>
      </SurfaceCard>

      <SurfaceCard className="px-5 py-5">
        <p className="mb-5 text-[15px] font-semibold text-white/88">
          주요 키워드
        </p>

        {detail.keywords.length === 0 ? (
          <p className="text-sm text-white/50">키워드 데이터가 없습니다.</p>
        ) : (
          <ul className="space-y-3">
            {detail.keywords.map((item) => (
              <li
                key={item.keyword}
                className="flex items-center justify-between gap-3 rounded-xl px-2 py-2 transition hover:bg-white/[0.02]"
              >
                <div>
                  <p className="text-[18px] font-medium text-[#ff8a33]">
                    {item.keyword}
                  </p>
                  <p className="text-sm text-white/45">
                    언급량 {item.mention_count.toLocaleString()}회
                  </p>
                </div>

                <span className="text-[20px] font-semibold text-white/80">
                  {item.score}
                </span>
              </li>
            ))}
          </ul>
        )}
      </SurfaceCard>
    </AppShell>
  );
}

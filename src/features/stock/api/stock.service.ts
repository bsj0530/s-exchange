import type { Recommendation, Stock, StockDetail } from "../model/stock.types";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "/api/v1";

type HomeStockItem = {
  id: number;
  symbol: string;
  name: string;
  sector: string;
  current_price: number;
  rank_score: number | null;
  trending_rank: number | null;
};

type HomeResponse = {
  top_stocks: HomeStockItem[];
  recommended: HomeStockItem[];
};

type StockKeywordResponse = {
  keyword: string;
  score: number;
  mention_count: number;
};

type StockDetailResponse = {
  id: number;
  symbol: string;
  name: string;
  exchange: string;
  sector: string;
  description: string;
  current_price: number;
  market_cap: number;
  keywords: StockKeywordResponse[];
};

type SavedStockItem = {
  id: number;
  stock: {
    id: number;
    symbol: string;
    name: string;
    sector: string;
    current_price: number;
    rank_score: number | null;
    trending_rank: number | null;
  };
};

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const accessToken = localStorage.getItem("access_token");

  const res = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
      ...(options?.headers ?? {}),
    },
  });

  if (!res.ok) {
    throw new Error(`API request failed: ${res.status}`);
  }

  if (res.status === 204) {
    return null as T;
  }

  return res.json() as Promise<T>;
}

function toStock(item: HomeStockItem): Stock {
  return {
    id: item.id,
    symbol: item.symbol,
    name: item.name,
    score: item.rank_score ?? item.trending_rank ?? 0,
  };
}

function toRecommendation(item: HomeStockItem): Recommendation {
  return {
    id: item.id,
    symbol: item.symbol,
    name: item.name,
    score: item.rank_score ?? item.trending_rank ?? 0,
    reason: `${item.symbol} 관련 추천 종목입니다.`,
  };
}

function toStockDetail(item: StockDetailResponse): StockDetail {
  return {
    id: item.id,
    symbol: item.symbol,
    name: item.name,
    score: 0,
    sections: [
      {
        source: "ALL",
        keywords: item.keywords.map((keyword) => ({
          name: keyword.keyword,
          percent: keyword.score,
        })),
      },
    ],
  };
}

export const stockService = {
  async getTopStocks(): Promise<Stock[]> {
    const data = await request<HomeResponse>(
      "/home?top_limit=10&recommend_limit=10",
      {
        method: "GET",
      },
    );

    return data.top_stocks.map(toStock);
  },

  async getRecommendations(): Promise<Recommendation[]> {
    const data = await request<HomeResponse>(
      "/home?top_limit=10&recommend_limit=10",
      {
        method: "GET",
      },
    );

    return data.recommended.map(toRecommendation);
  },

  async getStockDetailBySymbol(symbol: string): Promise<StockDetail | null> {
    const normalized = symbol.trim().toUpperCase();

    if (!normalized) {
      return null;
    }

    const data = await request<StockDetailResponse>(`/stocks/${normalized}`, {
      method: "GET",
    });

    return toStockDetail(data);
  },

  async searchStocks(keyword: string): Promise<Stock[]> {
    const normalized = keyword.trim().toLowerCase();

    if (!normalized) {
      return [];
    }

    const data = await request<HomeResponse>(
      "/home?top_limit=100&recommend_limit=100",
      {
        method: "GET",
      },
    );

    const merged = [...data.top_stocks, ...data.recommended];
    const uniqueMap = new Map<string, HomeStockItem>();

    merged.forEach((item) => {
      if (!uniqueMap.has(item.symbol)) {
        uniqueMap.set(item.symbol, item);
      }
    });

    return Array.from(uniqueMap.values())
      .filter(
        (item) =>
          item.name.toLowerCase().includes(normalized) ||
          item.symbol.toLowerCase().includes(normalized),
      )
      .map(toStock);
  },

  async getFavorites(): Promise<string[]> {
    const data = await request<SavedStockItem[]>("/me/saved-stocks", {
      method: "GET",
    });

    return data.map((item) => item.stock.symbol);
  },

  async toggleFavorite(symbol: string): Promise<string[]> {
    const normalized = symbol.trim().toUpperCase();

    if (!normalized) {
      return this.getFavorites();
    }

    const favorites = await this.getFavorites();
    const isSaved = favorites.includes(normalized);

    if (isSaved) {
      await request<null>(`/me/saved-stocks/${normalized}`, {
        method: "DELETE",
      });
    } else {
      await request<SavedStockItem>("/me/saved-stocks", {
        method: "POST",
        body: JSON.stringify({ symbol: normalized }),
      });
    }

    return this.getFavorites();
  },

  async isFavorite(symbol: string): Promise<boolean> {
    const normalized = symbol.trim().toUpperCase();

    if (!normalized) {
      return false;
    }

    const favorites = await this.getFavorites();
    return favorites.includes(normalized);
  },

  async getFavoriteStocks(): Promise<Stock[]> {
    const data = await request<SavedStockItem[]>("/me/saved-stocks", {
      method: "GET",
    });

    return data.map((item) => toStock(item.stock));
  },
};

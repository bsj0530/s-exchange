import {
  recommendationsMock,
  stockDetailsMock,
  topStocksMock,
} from "@/features/mock/stock.mock";
import type { Recommendation, Stock, StockDetail } from "../model/stock.types";

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const stockService = {
  async getTopStocks(): Promise<Stock[]> {
    await delay(200);
    return topStocksMock;
  },

  async getRecommendations(): Promise<Recommendation[]> {
    await delay(200);
    return recommendationsMock;
  },

  async getStockDetailById(id: number): Promise<StockDetail | null> {
    await delay(200);
    return stockDetailsMock.find((item) => item.id === id) ?? null;
  },

  async searchStocks(keyword: string): Promise<Stock[]> {
    await delay(150);

    const normalized = keyword.trim().toLowerCase();
    if (!normalized) {
      return [];
    }

    return topStocksMock.filter((stock) =>
      stock.name.toLowerCase().includes(normalized),
    );
  },

  getFavorites(): number[] {
    const stored = localStorage.getItem("favorite-stocks");
    if (!stored) {
      return [];
    }

    try {
      return JSON.parse(stored) as number[];
    } catch {
      return [];
    }
  },

  toggleFavorite(id: number) {
    const current = this.getFavorites();

    const updated = current.includes(id)
      ? current.filter((item) => item !== id)
      : [...current, id];

    localStorage.setItem("favorite-stocks", JSON.stringify(updated));
    return updated;
  },

  isFavorite(id: number) {
    return this.getFavorites().includes(id);
  },

  getFavoriteStocks(): Stock[] {
    const favoriteIds = this.getFavorites();
    return topStocksMock.filter((stock) => favoriteIds.includes(stock.id));
  },
};

export interface Stock {
  id: number;
  symbol: string;
  name: string;
  score: number;
}

export interface Recommendation {
  id: number;
  symbol: string;
  name: string;
  score: number;
  reason: string;
}

export interface KeywordItem {
  name: string;
  percent: number;
}

export interface KeywordSource {
  source: string;
  keywords: KeywordItem[];
}

export interface StockDetail {
  id: number;
  symbol: string;
  name: string;
  score: number;
  sections: KeywordSource[];
}

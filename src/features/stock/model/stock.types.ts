export interface Stock {
  id: number;
  name: string;
  score: number;
}

export interface Recommendation {
  id: number;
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
  name: string;
  score: number;
  sections: KeywordSource[];
}

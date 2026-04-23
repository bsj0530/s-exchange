// import type {
//   Recommendation,
//   Stock,
//   StockDetail,
// } from "@/features/stock/model/stock.types";

// export const topStocksMock: Stock[] = [
//   { id: 1, name: "NVIDIA", score: 20 },
//   { id: 2, name: "Tesla", score: 15 },
//   { id: 3, name: "Apple", score: 10 },
//   { id: 4, name: "Microsoft", score: 9 },
//   { id: 5, name: "Amazon", score: 8 },
//   { id: 6, name: "Meta", score: 7 },
//   { id: 7, name: "AMD", score: 6 },
//   { id: 8, name: "Palantir", score: 3 },
//   { id: 9, name: "Netflix", score: 0.5 },
//   { id: 10, name: "Coinbase", score: 0.5 },
// ];

// export const recommendationsMock: Recommendation[] = [
//   {
//     id: 1,
//     name: "NVIDIA",
//     score: 3,
//     reason:
//       "AI 반도체 수요와 시장 관심도가 동시에 높게 유지되고 있어 단기 모멘텀이 이어질 가능성이 있습니다.",
//   },
//   {
//     id: 2,
//     name: "Tesla",
//     score: 1,
//     reason:
//       "전기차 수요, 자율주행 기대감, 거래량 증가가 겹치며 단기 트레이딩 관점에서 관심이 모이는 흐름입니다.",
//   },
// ];

// export const stockDetailsMock: StockDetail[] = [
//   {
//     id: 1,
//     name: "NVIDIA",
//     score: 20,
//     sections: [
//       {
//         source: "Reddit",
//         keywords: [
//           { name: "AI", percent: 30 },
//           { name: "GPU", percent: 26 },
//           { name: "실적", percent: 20 },
//           { name: "데이터센터", percent: 14 },
//           { name: "성장", percent: 10 },
//         ],
//       },
//       {
//         source: "X",
//         keywords: [
//           { name: "AI", percent: 28 },
//           { name: "반도체", percent: 24 },
//           { name: "모멘텀", percent: 21 },
//           { name: "실적", percent: 16 },
//           { name: "수급", percent: 11 },
//         ],
//       },
//       {
//         source: "Stocktwits",
//         keywords: [
//           { name: "breakout", percent: 32 },
//           { name: "earnings", percent: 28 },
//           { name: "AI", percent: 22 },
//           { name: "bullish", percent: 18 },
//         ],
//       },
//       {
//         source: "SAVE",
//         keywords: [
//           { name: "성장주", percent: 35 },
//           { name: "기관수급", percent: 25 },
//           { name: "단기상승", percent: 22 },
//           { name: "관심집중", percent: 18 },
//         ],
//       },
//     ],
//   },
//   {
//     id: 2,
//     name: "Tesla",
//     score: 15,
//     sections: [
//       {
//         source: "Reddit",
//         keywords: [
//           { name: "전기차", percent: 31 },
//           { name: "자율주행", percent: 24 },
//           { name: "로보택시", percent: 18 },
//           { name: "거래량", percent: 15 },
//           { name: "반등", percent: 12 },
//         ],
//       },
//       {
//         source: "X",
//         keywords: [
//           { name: "EV", percent: 30 },
//           { name: "FSD", percent: 25 },
//           { name: "momentum", percent: 18 },
//           { name: "delivery", percent: 15 },
//           { name: "swing", percent: 12 },
//         ],
//       },
//     ],
//   },
//   {
//     id: 3,
//     name: "Apple",
//     score: 10,
//     sections: [
//       {
//         source: "Reddit",
//         keywords: [
//           { name: "아이폰", percent: 29 },
//           { name: "실적", percent: 23 },
//           { name: "서비스", percent: 19 },
//           { name: "생태계", percent: 17 },
//           { name: "안정성", percent: 12 },
//         ],
//       },
//       {
//         source: "X",
//         keywords: [
//           { name: "AAPL", percent: 27 },
//           { name: "buyback", percent: 23 },
//           { name: "services", percent: 21 },
//           { name: "earnings", percent: 17 },
//           { name: "longterm", percent: 12 },
//         ],
//       },
//     ],
//   },
//   {
//     id: 4,
//     name: "Microsoft",
//     score: 9,
//     sections: [
//       {
//         source: "Reddit",
//         keywords: [
//           { name: "클라우드", percent: 30 },
//           { name: "AI", percent: 24 },
//           { name: "오픈AI", percent: 18 },
//           { name: "실적", percent: 16 },
//           { name: "안정성", percent: 12 },
//         ],
//       },
//       {
//         source: "X",
//         keywords: [
//           { name: "MSFT", percent: 28 },
//           { name: "Azure", percent: 24 },
//           { name: "Copilot", percent: 20 },
//           { name: "earnings", percent: 16 },
//           { name: "cloud", percent: 12 },
//         ],
//       },
//     ],
//   },
//   {
//     id: 5,
//     name: "Amazon",
//     score: 8,
//     sections: [
//       {
//         source: "Reddit",
//         keywords: [
//           { name: "AWS", percent: 31 },
//           { name: "이커머스", percent: 22 },
//           { name: "광고", percent: 18 },
//           { name: "물류", percent: 16 },
//           { name: "성장", percent: 13 },
//         ],
//       },
//       {
//         source: "X",
//         keywords: [
//           { name: "AMZN", percent: 28 },
//           { name: "AWS", percent: 25 },
//           { name: "ads", percent: 18 },
//           { name: "cloud", percent: 16 },
//           { name: "margin", percent: 13 },
//         ],
//       },
//     ],
//   },
//   {
//     id: 6,
//     name: "Meta",
//     score: 7,
//     sections: [
//       {
//         source: "Reddit",
//         keywords: [
//           { name: "광고", percent: 30 },
//           { name: "릴스", percent: 21 },
//           { name: "AI", percent: 19 },
//           { name: "메타버스", percent: 16 },
//           { name: "실적", percent: 14 },
//         ],
//       },
//       {
//         source: "X",
//         keywords: [
//           { name: "META", percent: 29 },
//           { name: "ads", percent: 24 },
//           { name: "AI", percent: 18 },
//           { name: "reels", percent: 16 },
//           { name: "growth", percent: 13 },
//         ],
//       },
//     ],
//   },
//   {
//     id: 7,
//     name: "AMD",
//     score: 6,
//     sections: [
//       {
//         source: "Reddit",
//         keywords: [
//           { name: "GPU", percent: 28 },
//           { name: "AI", percent: 24 },
//           { name: "반도체", percent: 20 },
//           { name: "서버", percent: 16 },
//           { name: "경쟁", percent: 12 },
//         ],
//       },
//       {
//         source: "X",
//         keywords: [
//           { name: "AMD", percent: 30 },
//           { name: "MI300", percent: 22 },
//           { name: "chips", percent: 19 },
//           { name: "AI", percent: 17 },
//           { name: "datacenter", percent: 12 },
//         ],
//       },
//     ],
//   },
//   {
//     id: 8,
//     name: "Palantir",
//     score: 3,
//     sections: [
//       {
//         source: "Reddit",
//         keywords: [
//           { name: "정부계약", percent: 29 },
//           { name: "AI", percent: 24 },
//           { name: "플랫폼", percent: 19 },
//           { name: "성장", percent: 16 },
//           { name: "수주", percent: 12 },
//         ],
//       },
//       {
//         source: "X",
//         keywords: [
//           { name: "PLTR", percent: 31 },
//           { name: "AIP", percent: 24 },
//           { name: "government", percent: 18 },
//           { name: "growth", percent: 15 },
//           { name: "momentum", percent: 12 },
//         ],
//       },
//     ],
//   },
//   {
//     id: 9,
//     name: "Netflix",
//     score: 0.5,
//     sections: [
//       {
//         source: "Reddit",
//         keywords: [
//           { name: "구독자", percent: 30 },
//           { name: "콘텐츠", percent: 24 },
//           { name: "광고요금제", percent: 19 },
//           { name: "실적", percent: 15 },
//           { name: "성장", percent: 12 },
//         ],
//       },
//       {
//         source: "X",
//         keywords: [
//           { name: "NFLX", percent: 28 },
//           { name: "subs", percent: 23 },
//           { name: "ads", percent: 20 },
//           { name: "earnings", percent: 17 },
//           { name: "streaming", percent: 12 },
//         ],
//       },
//     ],
//   },
//   {
//     id: 10,
//     name: "Coinbase",
//     score: 0.5,
//     sections: [
//       {
//         source: "Reddit",
//         keywords: [
//           { name: "비트코인", percent: 32 },
//           { name: "거래량", percent: 25 },
//           { name: "암호화폐", percent: 18 },
//           { name: "변동성", percent: 14 },
//           { name: "ETF", percent: 11 },
//         ],
//       },
//       {
//         source: "X",
//         keywords: [
//           { name: "COIN", percent: 30 },
//           { name: "BTC", percent: 24 },
//           { name: "crypto", percent: 19 },
//           { name: "volume", percent: 15 },
//           { name: "ETF", percent: 12 },
//         ],
//       },
//     ],
//   },
// ];

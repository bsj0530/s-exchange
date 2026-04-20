import type { Recommendation } from "../model/stock.types";

export default function RecommendationCard({ item }: { item: Recommendation }) {
  return (
    <div className="rounded-[28px] bg-[#161c21] p-5">
      <div className="mb-2 flex justify-between text-lg">
        <span className="text-white">{item.name}</span>
        <span className="text-red-500">{item.score}%</span>
      </div>

      <p className="text-sm leading-relaxed text-orange-400">{item.reason}</p>
    </div>
  );
}

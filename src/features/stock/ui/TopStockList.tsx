import type { Stock } from "../model/stock.types";

export default function TopStockList({ data }: { data: Stock[] }) {
  return (
    <div className="rounded-[28px] bg-[#161c21] p-5">
      <h2 className="mb-4 text-sm text-white/80">오늘의 TOP 10</h2>

      <ul className="space-y-3">
        {data.map((stock, index) => (
          <li key={stock.id} className="flex justify-between text-lg">
            <span className="text-white/90">
              {index + 1}. {stock.name}
            </span>

            <span className="font-semibold text-red-500">{stock.score}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

import { cn, formatAmount, formatDateTime } from "@/lib/utils";
import type { DemoTransaction } from "@/lib/demo-data";

export default function TransactionsTable({ transactions }: { transactions: DemoTransaction[] }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-chart">
      <table className="w-full min-w-[640px] text-left text-sm">
        <thead className="bg-gray-25 text-gray-600">
          <tr>
            <th className="px-4 py-3 font-medium">Transaction</th>
            <th className="px-4 py-3 font-medium">Amount</th>
            <th className="px-4 py-3 font-medium">Status</th>
            <th className="px-4 py-3 font-medium">Date</th>
            <th className="px-4 py-3 font-medium">Category</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((t) => {
            const out = t.amount < 0;
            return (
              <tr key={t.id} className="border-t border-gray-200">
                <td className="max-w-[220px] truncate px-4 py-3 font-semibold text-gray-900">{t.name}</td>
                <td className={cn("px-4 py-3 font-semibold", out ? "text-[#f04438]" : "text-success-600")}>
                  {out ? "-" : "+"}
                  {formatAmount(Math.abs(t.amount))}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={cn(
                      "rounded-full px-2 py-0.5 text-xs font-medium",
                      t.status === "Success" ? "bg-success-50 text-success-700" : "bg-gray-200 text-gray-700"
                    )}
                  >
                    {t.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-gray-600">{formatDateTime(new Date(t.date)).dateTime}</td>
                <td className="px-4 py-3">
                  <span className="rounded-full bg-blue-25 px-2 py-0.5 text-xs font-medium text-blue-700">{t.category}</span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

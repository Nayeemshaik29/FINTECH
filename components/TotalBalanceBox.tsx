import { formatAmount } from "@/lib/utils";
import type { DemoAccount } from "@/lib/demo-data";

const COLORS = ["#0179FE", "#6172F3", "#2E90FA"];

export default function TotalBalanceBox({ accounts }: { accounts: DemoAccount[] }) {
  const total = accounts.reduce((sum, a) => sum + a.balance, 0);
  let acc = 0;
  const stops = accounts
    .map((a, i) => {
      const from = (acc / total) * 100;
      acc += a.balance;
      return `${COLORS[i % COLORS.length]} ${from}% ${(acc / total) * 100}%`;
    })
    .join(", ");

  return (
    <section className="flex items-center gap-6 rounded-xl border border-gray-200 bg-white p-5 shadow-chart">
      <div
        role="img"
        aria-label="Balance split across accounts"
        className="relative size-28 shrink-0 rounded-full"
        style={{ background: `conic-gradient(${stops})` }}
      >
        <div className="absolute inset-4 rounded-full bg-white" />
      </div>
      <div className="flex flex-col gap-2">
        <p className="text-sm font-medium text-gray-600">
          {accounts.length} Bank Accounts
        </p>
        <p className="text-3xl font-bold text-gray-900">{formatAmount(total)}</p>
        <p className="text-sm text-gray-500">Total current balance</p>
      </div>
    </section>
  );
}

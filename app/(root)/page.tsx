import BankCard from "@/components/BankCard";
import HeaderBox from "@/components/HeaderBox";
import TotalBalanceBox from "@/components/TotalBalanceBox";
import TransactionsTable from "@/components/TransactionsTable";
import { demoAccounts, demoTransactions, demoUser } from "@/lib/demo-data";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col gap-8 xl:flex-row">
      <div className="flex flex-1 flex-col gap-8">
        <HeaderBox title="Welcome," user={demoUser.firstName} subtext="Access and manage your account and transactions efficiently." />
        <TotalBalanceBox accounts={demoAccounts} />
        <section className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-900">Recent transactions</h2>
            <Link href="/transaction-history" className="text-sm font-semibold text-bankGradient">
              View all
            </Link>
          </div>
          <TransactionsTable transactions={demoTransactions.slice(0, 5)} />
        </section>
      </div>
      <aside className="flex flex-col gap-4 xl:w-[340px]">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-900">My banks</h2>
          <Link href="/my-banks" className="text-sm font-semibold text-bankGradient">
            See all
          </Link>
        </div>
        {demoAccounts.slice(0, 2).map((a) => (
          <BankCard key={a.id} account={a} />
        ))}
      </aside>
    </div>
  );
}

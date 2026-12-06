import HeaderBox from "@/components/HeaderBox";
import TransactionsTable from "@/components/TransactionsTable";
import { demoTransactions } from "@/lib/demo-data";

export default function TransactionHistory() {
  return (
    <div className="flex flex-col gap-8">
      <HeaderBox title="Transaction History" subtext="See your bank details and transactions." />
      <TransactionsTable transactions={demoTransactions} />
    </div>
  );
}

import BankCard from "@/components/BankCard";
import HeaderBox from "@/components/HeaderBox";
import { demoAccounts } from "@/lib/demo-data";

export default function MyBanks() {
  return (
    <div className="flex flex-col gap-8">
      <HeaderBox title="My Bank Accounts" subtext="Effortlessly manage your banking activities." />
      <div className="flex flex-wrap gap-6">
        {demoAccounts.map((a) => (
          <BankCard key={a.id} account={a} />
        ))}
      </div>
    </div>
  );
}

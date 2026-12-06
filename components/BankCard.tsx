import Image from "next/image";
import { formatAmount } from "@/lib/utils";
import type { DemoAccount } from "@/lib/demo-data";
import { demoUser } from "@/lib/demo-data";

export default function BankCard({ account }: { account: DemoAccount }) {
  const credit = account.type === "credit";
  return (
    <div
      className={`relative flex h-[190px] w-full max-w-[320px] flex-col justify-between overflow-hidden rounded-[20px] p-5 text-white shadow-creditCard ${
        credit ? "bg-bank-green-gradient" : "bg-bank-gradient"
      }`}
    >
      <div>
        <p className="text-base font-bold">{account.bank}</p>
        <p className="text-sm opacity-90">{account.name}</p>
        <p className="mt-2 text-xl font-semibold">{formatAmount(account.balance)}</p>
      </div>
      <div className="flex items-end justify-between">
        <div>
          <p className="text-xs font-semibold uppercase">
            {demoUser.firstName} {demoUser.lastName}
          </p>
          <p className="text-sm tracking-[1.1px]">●●●● ●●●● ●●●● {account.mask}</p>
        </div>
        <Image src={credit ? "/icons/mastercard.svg" : "/icons/visa.svg"} width={40} height={32} alt="" />
      </div>
    </div>
  );
}

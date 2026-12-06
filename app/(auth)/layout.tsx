import BankCard from "@/components/BankCard";
import { demoAccounts } from "@/lib/demo-data";

export default function AuthLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <main className="flex min-h-screen w-full font-inter">
      <div className="flex flex-1 items-center justify-center px-6 py-10">{children}</div>
      <div className="hidden w-1/2 flex-col items-center justify-center gap-8 bg-bank-gradient p-12 text-white lg:flex">
        <div className="max-w-sm">
          <h2 className="font-ibm-plex-serif text-4xl font-bold leading-tight">Banking, all in one place.</h2>
          <p className="mt-3 text-white/85">See balances, track spending and move money across your accounts.</p>
        </div>
        <div className="rotate-[-4deg]">
          <BankCard account={demoAccounts[2]} />
        </div>
      </div>
    </main>
  );
}

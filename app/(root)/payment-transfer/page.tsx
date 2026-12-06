"use client";

import HeaderBox from "@/components/HeaderBox";
import { Label } from "@/components/ui/label";
import { demoAccounts } from "@/lib/demo-data";
import { useState } from "react";

const field = "w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-gray-900 shadow-form focus:border-bankGradient focus:outline-none";

export default function PaymentTransfer() {
  const [sent, setSent] = useState(false);
  return (
    <div className="flex max-w-xl flex-col gap-8">
      <HeaderBox title="Payment Transfer" subtext="Provide any specific details or notes related to the payment transfer." />
      <form
        className="flex flex-col gap-5"
        onSubmit={(e) => {
          e.preventDefault();
          setSent(true);
        }}
      >
        <div className="flex flex-col gap-2">
          <Label htmlFor="from">From account</Label>
          <select id="from" className={field} required>
            {demoAccounts.map((a) => (
              <option key={a.id}>
                {a.bank} · {a.name} (••{a.mask})
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="to">Recipient email</Label>
          <input id="to" type="email" required placeholder="friend@example.com" className={field} />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="amount">Amount (USD)</Label>
          <input id="amount" type="number" min="1" step="0.01" required placeholder="50.00" className={field} />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="note">Note (optional)</Label>
          <textarea id="note" rows={3} className={field} placeholder="Dinner split" />
        </div>
        <button type="submit" className="rounded-lg bg-bank-gradient py-3 font-semibold text-white shadow-form">
          Transfer funds
        </button>
        {sent && (
          <p role="status" className="rounded-lg bg-success-50 p-3 text-sm text-success-700">
            Demo only: no money was moved. A real backend is on the roadmap.
          </p>
        )}
      </form>
    </div>
  );
}

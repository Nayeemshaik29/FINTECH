// Fictional demo data so the UI works without a backend or bank connection.
export const demoUser = { firstName: "Alex", lastName: "Morgan", email: "alex.morgan@example.com" };

export type DemoAccount = {
  id: string;
  bank: string;
  name: string;
  mask: string;
  balance: number;
  type: "depository" | "credit";
};

export const demoAccounts: DemoAccount[] = [
  { id: "a1", bank: "Northwind Bank", name: "Everyday Checking", mask: "4821", balance: 12450.3, type: "depository" },
  { id: "a2", bank: "Contoso Savings", name: "Rainy Day Savings", mask: "7730", balance: 8200.0, type: "depository" },
  { id: "a3", bank: "Fabrikam Credit", name: "Travel Rewards", mask: "1099", balance: 2310.75, type: "credit" },
];

export type DemoTransaction = {
  id: string;
  name: string;
  amount: number; // negative = money out
  date: string; // ISO
  category: "Food and Drink" | "Travel" | "Transfer" | "Shopping" | "Payment";
  status: "Success" | "Processing";
};

export const demoTransactions: DemoTransaction[] = [
  { id: "t1", name: "Blue Bottle Coffee", amount: -6.5, date: "2026-12-05T08:42:00", category: "Food and Drink", status: "Processing" },
  { id: "t2", name: "Salary: Acme Corp", amount: 3200, date: "2026-12-01T09:00:00", category: "Payment", status: "Success" },
  { id: "t3", name: "Airline Tickets", amount: -412.9, date: "2026-11-29T18:15:00", category: "Travel", status: "Success" },
  { id: "t4", name: "Transfer to Savings", amount: -500, date: "2026-11-28T10:05:00", category: "Transfer", status: "Success" },
  { id: "t5", name: "Online Bookstore", amount: -38.2, date: "2026-11-26T20:31:00", category: "Shopping", status: "Success" },
  { id: "t6", name: "Neighbourhood Bakery", amount: -14.75, date: "2026-11-25T07:50:00", category: "Food and Drink", status: "Success" },
  { id: "t7", name: "Ride Share", amount: -22.4, date: "2026-11-24T22:10:00", category: "Travel", status: "Success" },
];

# FINTECH 💳

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/assets/banner-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset=".github/assets/banner-light.svg">
    <img src=".github/assets/banner-dark.svg" width="100%" alt="FINTECH: three account cards slide in.">
  </picture>
</p>

> A modern **banking dashboard front-end** built with Next.js 15, TypeScript and Tailwind CSS: auth screens, a sidebar layout and a home dashboard for accounts and transactions.

![Next.js](https://img.shields.io/badge/Next.js-15-101828?logo=nextdotjs&logoColor=3B82F6)
![React](https://img.shields.io/badge/React-19-101828?logo=react&logoColor=3B82F6)
![TypeScript](https://img.shields.io/badge/TypeScript-101828?logo=typescript&logoColor=6CE9A6)
![Tailwind](https://img.shields.io/badge/Tailwind-3-101828?logo=tailwindcss&logoColor=6CE9A6)
![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-Radix-101828?logoColor=6CE9A6)

## ✨ What's inside

- 🏠 **Dashboard:** welcome header, total balance with a donut split across accounts, recent transactions, bank-card previews
- 🏦 **My Banks:** card view of every linked account (checking, savings, credit)
- 🧾 **Transaction History:** table with amount colouring, status and category pills
- 💸 **Transfer Funds:** validated form (UI only, nothing is sent)
- 🔐 **Log in / Sign up:** responsive forms with client-side validation
- 📱 **Responsive:** fixed sidebar on desktop, hamburger menu on mobile
- 🧩 Tailwind design tokens, Radix `Label`, Inter + IBM Plex Serif fonts

> 🚧 **Demo data only.** Accounts and transactions are fictional (`lib/demo-data.ts`) and the auth and transfer forms are not connected to a backend yet.

## 📸 Screenshots

<p align="center"><img src="docs/shot-dashboard.jpg" width="100%" alt="Dashboard with sidebar, total balance donut, recent transactions and bank cards"/></p>

<table>
  <tr>
    <td align="center"><img src="docs/shot-sign-in.jpg" width="330" alt="Log in screen"/><br/><b>Log in</b></td>
    <td align="center"><img src="docs/shot-sign-up.jpg" width="330" alt="Sign up screen with brand panel"/><br/><b>Sign up</b></td>
    <td align="center"><img src="docs/shot-mobile.jpg" width="150" alt="Mobile dashboard"/><br/><b>Mobile</b></td>
  </tr>
</table>

## 🏗️ Structure

```mermaid
flowchart TD
    A["app/layout.tsx<br/>fonts + globals"] --> B["(auth)/layout<br/>form + brand panel"]
    A --> C["(root)/layout<br/>Sidebar / MobileNav"]
    B --> B1["sign-in"]
    B --> B2["sign-up"]
    C --> C1["/ Dashboard"]
    C --> C2["/my-banks"]
    C --> C3["/transaction-history"]
    C --> C4["/payment-transfer"]
    C1 --> D["components: TotalBalanceBox · BankCard · TransactionsTable"]
    D --> E["lib/demo-data.ts<br/>(swap for a real API)"]
```

## 🚀 Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## 🔐 Things to know

- `constants/index.ts` contains Plaid sandbox access tokens and Appwrite item IDs left over from a tutorial. They are sandbox values, but remove them before connecting a real bank integration.
- The sign-in and sign-up forms only validate input and then open the dashboard. There is no authentication yet.

## 🗺️ Roadmap

- [x] Scaffold, routing groups, design tokens
- [x] Sidebar / mobile nav, dashboard, banks, transactions, transfer and auth screens
- [ ] Real authentication and sessions
- [ ] Bank linking and live transactions (replace `lib/demo-data.ts`)
- [ ] Charts by spending category

> For a full banking platform with real backend services, see **[SentinelBank](https://github.com/Nayeemshaik29/SentinelBank)**.

---

## Author

**Shaik Nayeem Basha**, Associate Software Engineer.
[GitHub](https://github.com/Nayeemshaik29) · [LinkedIn](https://www.linkedin.com/in/nayeem-shaik29/)

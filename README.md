# FINTECH 💳

<p align="center"><img src="docs/banner.svg" width="100%" alt="FINTECH banner"/></p>

> A modern **banking dashboard front-end** built with Next.js 15, TypeScript and Tailwind CSS: auth screens, a sidebar layout and a home dashboard for accounts and transactions.

![Next.js](https://img.shields.io/badge/Next.js-15-000000?logo=nextdotjs)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind-CSS-06B6D4?logo=tailwindcss&logoColor=white)
![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-Radix-111111)

## ✨ What's inside

> 🚧 **Early scaffold.** The routing, tooling and design assets are in place; the screens themselves are still placeholders.

- 🗂️ **Two route groups:** `(auth)` for sign-in / sign-up and `(root)` for the dashboard, each with its own layout
- 🧭 **Navigation config** in `constants/` (Home, My Banks, Transaction History) ready for a sidebar
- 🎨 **Icon set** in `public/icons/` and typed models in `types/`
- 🧩 **shadcn/ui + Radix** set up with `class-variance-authority` and `tailwind-merge`

## 🏗️ Structure

```mermaid
flowchart TD
    A["app/layout.tsx"] --> B["(auth)/layout"]
    A --> C["(root)/layout<br/>sidebar (planned)"]
    B --> B1["sign-in (placeholder)"]
    B --> B2["sign-up (placeholder)"]
    C --> C1["Home (placeholder)"]
    C --> C2["My Banks · Transactions<br/>(planned)"]
```

## 🚀 Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## 🗺️ Roadmap

- [x] Project scaffold, routing groups, icons, UI primitives
- [ ] Sidebar and dashboard layout
- [ ] Sign-in and sign-up forms
- [ ] Authentication backend and sessions
- [ ] Bank linking and transaction history
- [ ] Money transfer flow

> For a full banking platform with real backend services, see **[SentinelBank](https://github.com/Nayeemshaik29/SentinelBank)**.

---

<p align="center">Built by <a href="https://github.com/Nayeemshaik29"><b>Shaik Nayeem Basha</b></a> · <a href="https://nayeem-shaik.vercel.app">Portfolio</a></p>

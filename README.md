# IPL T20 Dashboard (Demo)

A modern, responsive IPL T20 dashboard built with Next.js (App Router), React, TypeScript, and Tailwind CSS.  
Showcases live match info, upcoming schedule, and points table with a clean, mobile-friendly UI.

> **Note:** This project uses only dummy data. Web scraping of `iplt20.com` is intentionally **not implemented** due to legal and CORS restrictions.

---

## 🛠 Tech Stack

- **Next.js 14** (App Router)
- **React + TypeScript**
- **Tailwind CSS** (utility-first styling)
- **Lucide React** (icon set)
- **API Route** (`/api/scrape`) serving structured mock data

---

## ✨ Features

- **Mobile-first, responsive UI** inspired by professional sports dashboards
- **Tabs navigation:**  
  - **Overview:** Live match card, key stats, upcoming matches preview  
  - **Schedule:** Scrollable list of all upcoming matches  
  - **Points Table:** Tournament standings with NRR coloring
- **Live match card:**  
  - Team logos, scores, overs, batsmen, bowler, last over balls
- **Upcoming matches grid:**  
  - Date, time, venue, team logos
- **Stats cards:**  
  - Total teams, matches played, highest score, table leader
- **Points table:**  
  - Playoff qualification highlight, NRR color coding, sticky header
- **Online/offline indicator** in header
- **Periodic refresh:** Data updates every 30 seconds during live matches
- **Disclaimer banner:** Clearly states use of dummy data and no scraping
- **Clean, modern UI:**  
  - Soft colors, rounded corners, subtle shadows, light gray borders
  - Accessible color contrast and hover effects

---

## 🚀 Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. **Open in browser:**  
   [http://localhost:3000](http://localhost:3000)

---

## 📊 Data Source

- Data is served from the local API route:  
  `GET /api/scrape`
- Returns curated dummy data for matches and points table, plus a timestamp and disclaimer

---

## ⚠️ Notes on Scraping

- **Web scraping of `iplt20.com` is NOT implemented** due to legal and CORS restrictions.
- This repository intentionally avoids scraping and uses mock data only.

---

## 🌐 Deploy

You can deploy the app to Vercel:

```bash
npm run build
```

Then follow [Vercel’s deployment guide](https://vercel.com/docs/concepts/deployments/importing-a-project) for importing this repo.

---

## 📄 License

MIT

# Knockout Grid

A multi-sport live dashboard and tournament tracking web application built with **React 19**, **TypeScript**, **Vite**, and **Tailwind CSS**.

---

## Features

- **Multi-Sport Coverage**: Real-time scores, standings, and tournament grids for:
  - ⚽ Football (Soccer)
  - 🏀 Basketball (NBA)
  - 🏎️ Formula 1
  - 🏏 Cricket (IPL & T20)
  - 🥊 Combat Sports (UFC / MMA)
- **Interactive UI**:
  - Live ticker and dynamic fixture cards
  - Standings tables with league filters
  - Ambient stadium theme with smooth GSAP animations
  - Player and match detail modals
  - Custom API key configuration modal
- **Hybrid Data Pipeline**: Supports free public feeds (ESPN, OpenF1, TheSportsDB) with optional API-Sports and RapidAPI live sync.

---

## Tech Stack

- **Framework**: React 19 + TypeScript + Vite
- **Styling**: Tailwind CSS + PostCSS
- **Animation**: GSAP + Canvas Confetti
- **Icons**: Lucide React
- **Routing**: React Router v7
- **Linter**: Oxlint

---

## Getting Started

### Prerequisites

- Node.js (v18+)
- npm / pnpm / yarn

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/HARSH1401/knockout-grid.git
   cd knockout-grid
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure environment variables**:
   ```bash
   cp .env.example .env
   ```
   Add your API keys to `.env` (optional — free public endpoints work out of the box).

4. **Start the development server**:
   ```bash
   npm run dev
   ```

5. **Build for production**:
   ```bash
   npm run build
   ```

---

## License

MIT License.

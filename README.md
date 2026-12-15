# TradeVision AI — Multimodal Market & Risk Intelligence Suite

**Live Interactive Preview:** https://shivanshSWE-cmd.github.io/TradeVision-AI/

---

## Project Overview

**TradeVision AI** is an AI-powered multimodal trading copilot designed to eliminate emotional decision-making and analysis paralysis for retail traders. Instead of manually juggling dozens of lagging indicators or switching across multiple news feeds, a user simply uploads a **chart screenshot** (from any broker or asset class) and receives a structured trading plan: **directional bias, key Entry/Stop-Loss/Target levels, macro risk context, and strict Risk-to-Reward validation**.

### The Problem
Retail traders lose capital largely due to three avoidable gaps:
1. **Emotional Trading & FOMO:** Entering trades impulsively without a predefined invalidation level or position sizing plan.
2. **Analysis Paralysis:** Beginners struggle to read raw price action, support/resistance zones, and multi-timeframe alignment across complex charting tools.
3. **Macro & News Blindness:** Taking technical setups right before high-impact economic releases (RBI Policy, US Fed decisions, CPI prints) often triggers avoidable stop-outs.

### Our Solution
TradeVision AI bridges technical chart reading, macro awareness, and mathematical risk discipline in one unified workspace:
- **Zero-Input Chart Decoding (Vision AI):** Upload any candlestick chart image (Crypto, Forex, Commodities, or Indian Equities like NIFTY/SENSEX) to extract trend structure, setup quality, and key price levels.
- **Multi-Timeframe Confluence (MTC):** Compare lower-timeframe execution charts (e.g., `5M`) against higher-timeframe trend context (e.g., `1H`) to filter out low-probability counter-trend trades.
- **Automated Risk-Reward Gatekeeper:** Converts Entry, Stop-Loss, Target, and account risk policy (`0.5%–3.0%`) into exact position size (units/lots) and flags setups below a healthy `1 : 1.5` Risk-to-Reward threshold.
- **Macro Volatility & Sentiment Radar:** Cross-checks technical signals with global market sentiment and upcoming economic events so traders never walk blindly into scheduled volatility.
- **Interactive AI Trade Mentor:** Context-aware chat assistant that explains the reasoning behind a setup and helps review trade discipline.

---

## Architecture & Workflow

```text
┌─────────────────────────────────────────────────────────────┐
│                React + Tailwind Frontend UI                 │
│  • Standard & Multi-Timeframe Chart Uploader                │
│  • Interactive Position Sizing & R:R Risk Calculator        │
│  • Sentiment Heatmap, Macro Radar & AI Mentor Chat          │
└─────────────────────────────┬───────────────────────────────┘
                              │ REST API (FastAPI)
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                 TradeVision Backend Core                    │
│  ├── Visual Chart Reasoning Engine (Multimodal Vision LLM)  │
│  ├── Market Ticker & Sentiment Feed (yfinance)              │
│  ├── Macro Economic Event & Volatility Radar                │
│  └── Structured Output & Risk Parameter Extractor           │
└─────────────────────────────────────────────────────────────┘
```

---

## Tech Stack
- **Frontend:** React 19, Vite, Tailwind CSS, Lucide Icons
- **Backend API:** Python, FastAPI, Uvicorn
- **Planned AI & Data Integrations:** Multimodal Vision LLM (chart pattern & level extraction), `yfinance` (live market ticker & news sentiment), Economic Calendar feed

---

## Current Build Scope & Hackathon Roadmap

### Implemented in Current MVP
- **Interactive Dashboard Shell:** Complete multi-tab workspace covering Chart Scanner (Standard & Confluence upload views), Risk Calculator, Sentiment Heatmap, Macro Radar, Analytics, and AI Mentor Chat drawer.
- **Client-Side Risk Math Suite:** Real-time calculation of position size, capital risk amount, projected ROI, and `1 : R` setup safety validation.
- **FastAPI Contract & Preview Endpoints:** Functional REST routes (`/health`, `/ticker`, `/heatmap`, `/economic-events`, `/analyze`, `/analyze-confluence`, `/chat`) with deterministic sample payloads for end-to-end UI testing and live GitHub Pages preview.

### Next Development Milestones
- Connect live multimodal Vision LLM inference to `/analyze` and `/analyze-confluence` for real chart pixel decoding.
- Integrate live market prices, global index heatmaps, and breaking financial news feeds via `yfinance`.
- Wire context-aware LLM reasoning into the Falcon AI Mentor chat endpoint.
- Add trade journaling and broker webhook alerts for execution tracking.

---

## Project Structure

```text
TradeVision-AI/
├── README.md
└── Tradevision AI/
    ├── main.py              # FastAPI backend API & preview endpoints (port 9514)
    ├── requirements.txt     # Backend Python dependencies
    └── frontend/            # React + Vite + Tailwind UI
        ├── index.html
        ├── vite.config.js
        ├── package.json
        └── src/
```

---

## Running Locally

### 1. Start the Backend API (Optional)
```bash
cd "Tradevision AI"
pip install -r requirements.txt
python main.py
```
The FastAPI server starts on `http://localhost:9514`.

### 2. Start the Frontend
```bash
cd "Tradevision AI/frontend"
npm install
npm run dev
```
If the backend is not running locally, the frontend automatically operates in standalone preview mode with sample responses.

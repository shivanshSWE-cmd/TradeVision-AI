# TradeVision-AI (Prototype — 30% WIP)

Early prototype shell for **TradeVision AI**, containing the React/Vite frontend UI shell and mocked FastAPI endpoints. AI vision models and live market/news engines are not yet integrated.

**Live UI Preview (GitHub Pages):** https://shivanshSWE-cmd.github.io/TradeVision-AI/

---

## Development Status (~30% Complete)

### Completed (30%)
- [x] React + Vite + Tailwind CSS dashboard UI shell (`Tradevision AI/frontend`)
- [x] Chart image upload preview & standard/confluence mode switcher
- [x] Client-side Position Size & Risk-to-Reward calculator UI
- [x] Mocked FastAPI backend (`Tradevision AI/main.py`) with stubbed routes:
  - `GET /health`
  - `GET /ticker`
  - `GET /heatmap`
  - `GET /economic-events`
  - `POST /analyze`
  - `POST /analyze-confluence`
  - `POST /chat`

### Pending (70%)
- [ ] Multimodal Vision LLM integration for chart screenshot decoding
- [ ] Live market ticker & news sentiment ingestion (`yfinance`)
- [ ] Real-time macro economic calendar & volatility alerts
- [ ] Multi-timeframe (5M + 1H) confluence scoring engine
- [ ] Context-aware Falcon AI mentor chat backend

---

## Project Structure

```text
TradeVision-AI/
├── README.md
└── Tradevision AI/
    ├── main.py              # Mocked FastAPI server (port 9514)
    ├── requirements.txt     # Backend dependencies
    └── frontend/            # React + Vite UI shell
        ├── index.html
        ├── vite.config.js
        ├── package.json
        └── src/
```

---

## Local Setup

### 1. Run Mocked Backend (Optional)
```bash
cd "Tradevision AI"
pip install -r requirements.txt
python main.py
```
Backend runs at `http://localhost:9514`.

### 2. Run Frontend UI Shell
```bash
cd "Tradevision AI/frontend"
npm install
npm run dev
```
If the backend is not running locally, the UI automatically runs in static mock preview mode.

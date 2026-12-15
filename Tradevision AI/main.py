"""Mocked FastAPI backend for TradeVision AI (30% WIP Milestone).

Provides UI-shell endpoints with static placeholder responses while the
AI vision, market data, and news engines are still under development.
"""

from datetime import datetime, timedelta
from fastapi import FastAPI, UploadFile, File, Body
from fastapi.middleware.cors import CORSMiddleware
import uvicorn

app = FastAPI(title="TradeVision AI API (WIP)", version="0.3.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
@app.get("/health")
async def health_check():
    """Return prototype status and completion progress."""
    return {
        "status": "ok",
        "stage": "WIP",
        "completion": "30%",
        "message": "Frontend shell and mocked API routes active. AI engines pending.",
    }


@app.get("/ticker")
async def get_ticker():
    """Mock market ticker feed.

    TODO: Replace with live yfinance / broker feed in engine/ticker_engine.py.
    """
    return {
        "success": True,
        "mock": True,
        "prices": {
            "NIFTY": 22124.5,
            "GOLD": 2040.0,
            "BTC": 64230.1,
            "ETH": 3452.1,
        },
    }


@app.get("/heatmap")
async def get_heatmap():
    """Mock global sentiment heatmap.

    TODO: Connect real cross-market sentiment aggregator.
    """
    return {
        "success": True,
        "mock": True,
        "data": {
            "US Equities": {"sentiment": "Neutral", "change": "+0.00%", "status": "mock"},
            "Crypto": {"sentiment": "Pending", "change": "+0.00%", "status": "mock"},
            "Commodities": {"sentiment": "Pending", "change": "+0.00%", "status": "mock"},
        },
    }


@app.get("/economic-events")
async def get_events():
    """Mock economic calendar events.

    TODO: Integrate real-time macro calendar / LLM event parser.
    """
    now = datetime.now()
    return {
        "success": True,
        "mock": True,
        "events": [
            {
                "id": 1,
                "event": "Sample Macro Event (Mocked)",
                "impact": "MEDIUM",
                "time": (now + timedelta(hours=3)).isoformat(),
                "description": "Placeholder event until economic calendar integration is built.",
            }
        ],
    }


@app.post("/chat")
async def chat_with_falcon(payload: dict = Body(...)):
    """Mock AI assistant endpoint.

    TODO: Wire Groq LLM chat engine and chart analysis context.
    """
    query = payload.get("query", "")
    return {
        "success": True,
        "mock": True,
        "response": (
            f"[Prototype Stub] Received: '{query}'. "
            "Falcon AI chat inference is planned for a later milestone."
        ),
    }


@app.post("/analyze")
async def standard_analysis(file: UploadFile = File(...)):
    """Mock single-chart analysis endpoint.

    TODO: Integrate vision LLM model to inspect uploaded chart screenshots.
    """
    return {
        "success": True,
        "mock": True,
        "report": (
            "### PROTOTYPE STATUS (30% WIP)\n"
            f"Uploaded chart `{file.filename}` received by mocked `/analyze` endpoint.\n\n"
            "### MOCK SIGNAL PREVIEW\n"
            "Direction: WAIT\n"
            "Note: Vision AI chart decoding is not connected yet. "
            "Sample levels populated for Risk Calculator UI testing.\n\n"
            "### NEXT MILESTONE\n"
            "- Connect multimodal chart vision engine\n"
            "- Integrate live news sentiment check"
        ),
        "calc_data": {
            "entry": 22150.0,
            "sl": 22080.0,
            "tp": 22300.0,
            "lot_size": 50,
            "asset_name": "NIFTY (MOCK)",
        },
    }


@app.post("/analyze-confluence")
async def confluence_analysis(
    file_short: UploadFile = File(...),
    file_long: UploadFile = File(...),
):
    """Mock multi-timeframe confluence endpoint.

    TODO: Implement 5M + 1H dual-chart alignment scoring.
    """
    return {
        "success": True,
        "mock": True,
        "is_shq": False,
        "report": (
            "### CONFLUENCE STUB (30% WIP)\n"
            f"Received `{file_short.filename}` and `{file_long.filename}`.\n"
            "Multi-timeframe confluence engine is currently stubbed."
        ),
    }


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=9514)

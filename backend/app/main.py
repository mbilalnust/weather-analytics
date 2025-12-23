from __future__ import annotations

from pathlib import Path
from typing import List

from fastapi import FastAPI, HTTPException
from pydantic import BaseModel

app = FastAPI(title="Weather Analytics API", version="0.1.0")

DATA_PATH = Path(__file__).resolve().parents[2] / "data" / "sample_metrics.json"


class Metric(BaseModel):
    date_id: str
    country: str
    avg_temp_c: float
    avg_humidity: float
    records: int


@app.get("/health")
def health():
    return {"status": "ok"}


@app.get("/metrics", response_model=List[Metric])
def get_metrics():
    if not DATA_PATH.exists():
        raise HTTPException(status_code=500, detail="Metrics file missing")
    import json

    data = json.loads(DATA_PATH.read_text())
    return data


@app.get("/metrics/{country}", response_model=List[Metric])
def metrics_by_country(country: str):
    metrics = get_metrics()
    filtered = [m for m in metrics if m["country"].lower() == country.lower()]
    if not filtered:
        raise HTTPException(status_code=404, detail="No data for country")
    return filtered

# Weather Analytics Dashboard

Minimal analytics app for the weather ETL outputs (Athena/Spark). Backend: FastAPI serving aggregated metrics. Frontend: vanilla JS + Chart.js for quick visuals.

## Quickstart
```bash
# backend
cd backend
python3 -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```
In another terminal, serve the frontend (any static server) or open `frontend/index.html` directly; the JS expects the backend on `http://localhost:8000`.

## Structure
- `backend/app/main.py` — FastAPI API (`/health`, `/metrics`, `/metrics/{country}`) serving sample metrics from `data/sample_metrics.json`.
- `frontend/` — static HTML/JS/CSS using fetch + Chart.js.
- `data/sample_metrics.json` — stub data; replace with real aggregates from your gold layer.

## Deploy notes
- Containerize backend separately (not included here) and host frontend as static files (S3/CloudFront or Nginx). Point `apiBase` in `frontend/script.js` to the backend URL.
- Extend the backend to pull from Athena/Glue/Parquet or Postgres as needed; the schema is `date_id,country,avg_temp_c,avg_humidity,records`.

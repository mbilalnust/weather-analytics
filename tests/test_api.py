from fastapi.testclient import TestClient
from app.main import app

def test_health():
    client = TestClient(app)
    resp = client.get('/health')
    assert resp.status_code == 200
    assert resp.json()['status'] == 'ok'

def test_metrics():
    client = TestClient(app)
    resp = client.get('/metrics')
    assert resp.status_code == 200
    data = resp.json()
    assert isinstance(data, list)
    assert data

from fastapi.testclient import TestClient

from app.main import app


client = TestClient(app)


def test_health() -> None:
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok", "mode": "mock"}


def test_visibility_formula_is_transparent() -> None:
    response = client.get("/api/v1/visibility/summary", params={"brand_id": "brand-zhiyu"})
    payload = response.json()
    assert response.status_code == 200
    assert payload["score"] == 61.8
    assert sum(metric["weight"] for metric in payload["metrics"]) == 1


def test_monitor_run_is_queued() -> None:
    response = client.post(
        "/api/v1/monitor-runs",
        json={"brand_id": "brand-zhiyu", "prompt_ids": ["p1", "p2"], "providers": ["deepseek", "doubao"], "source_mode": "official_api"},
    )
    assert response.status_code == 202
    assert response.json()["status"] == "queued"

import os
import pytest
from fastapi.testclient import TestClient

os.environ["API_TOKEN"] = "testtoken"

from backend.main import app  # noqa: E402

client = TestClient(app)
AUTH_HEADER = {"Authorization": "Bearer testtoken"}


def test_unauthorized_list():
    r = client.get("/tasks/")
    assert r.status_code == 401


def test_create_and_get_list():
    # create
    payload = {"title": "Test task", "description": "desc", "status": "pending"}
    r = client.post("/tasks/", json=payload, headers=AUTH_HEADER)
    assert r.status_code == 200
    data = r.json()
    assert data["title"] == payload["title"]
    task_id = data["id"]

    # list
    r2 = client.get("/tasks/", headers=AUTH_HEADER)
    assert r2.status_code == 200
    items = r2.json()
    assert any(t["id"] == task_id for t in items)


def test_update_and_delete():
    # create
    payload = {"title": "To update", "description": "d", "status": "pending"}
    created = client.post("/tasks/", json=payload, headers=AUTH_HEADER).json()
    task_id = created["id"]

    # update
    r = client.put(f"/tasks/{task_id}", json={"status": "done"}, headers=AUTH_HEADER)
    assert r.status_code == 200
    assert r.json()["status"] == "done"

    # delete
    r = client.delete(f"/tasks/{task_id}", headers=AUTH_HEADER)
    assert r.status_code == 200


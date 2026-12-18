import os
os.environ["DATABASE_URL"] = "sqlite:///./test_taskflow.db"

from fastapi.testclient import TestClient
from app.main import app, Base, engine

client = TestClient(app)

def setup_function():
    Base.metadata.drop_all(bind=engine)
    Base.metadata.create_all(bind=engine)

def test_health():
    response = client.get("/api/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok"}

def test_create_and_list_task():
    created = client.post("/api/tasks", json={"title": "Apprendre Docker"})
    assert created.status_code == 201
    assert created.json()["title"] == "Apprendre Docker"
    listed = client.get("/api/tasks")
    assert len(listed.json()) == 1

def test_empty_title_rejected():
    response = client.post("/api/tasks", json={"title": "   "})
    assert response.status_code == 400

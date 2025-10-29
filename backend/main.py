import os
from fastapi import FastAPI, HTTPException, Depends, Response, Header
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from typing import List, Optional
import uvicorn

from database import SessionLocal, engine
from models import Base, Task, User
from schemas import TaskCreate, TaskUpdate, TaskResponse, LoginRequest, TokenResponse
import bcrypt

# IMPORTANT: when using Alembic, do not auto-create tables here.

app = FastAPI(
    title="Task Tracker API",
    description="API для управления задачами",
    version="1.0.0"
)

# Allow local Vite dev servers
# Development CORS: allow any origin (no credentials)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

def get_token_auth(authorization: str | None = Header(default=None)):
    required = os.getenv("API_TOKEN")
    if not required:
        # no auth configured — allow
        return
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Missing bearer token")
    token = authorization.removeprefix("Bearer ")
    if token != required:
        raise HTTPException(status_code=401, detail="Invalid token")

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@app.get("/")
async def root():
    return {"message": "Task Tracker API"}

@app.options("/tasks/")
def options_tasks():
    # CORS middleware will append the necessary headers
    return Response(status_code=200)

@app.options("/tasks/{task_id}")
def options_task_item(task_id: int):  # noqa: ARG001
    return Response(status_code=200)

@app.post("/auth/login", response_model=TokenResponse)
def login(data: LoginRequest, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.username == data.username).first()
    if not user or not bcrypt.checkpw(data.password.encode("utf-8"), user.password_hash.encode("utf-8")):
        raise HTTPException(status_code=401, detail="Invalid credentials")
    token = os.getenv("API_TOKEN", "devtoken")
    return TokenResponse(token=token)

@app.post("/tasks/", response_model=TaskResponse, dependencies=[Depends(get_token_auth)])
def create_task(task: TaskCreate, db: Session = Depends(get_db)):
    db_task = Task(**task.dict())
    db.add(db_task)
    db.commit()
    db.refresh(db_task)
    return db_task

@app.get("/tasks/", response_model=List[TaskResponse], dependencies=[Depends(get_token_auth)])
def get_tasks(status: Optional[str] = None, db: Session = Depends(get_db)):
    query = db.query(Task)
    if status:
        query = query.filter(Task.status == status)
    return query.all()

@app.get("/tasks/{task_id}", response_model=TaskResponse, dependencies=[Depends(get_token_auth)])
def get_task(task_id: int, db: Session = Depends(get_db)):
    task = db.query(Task).filter(Task.id == task_id).first()
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")
    return task

@app.put("/tasks/{task_id}", response_model=TaskResponse, dependencies=[Depends(get_token_auth)])
def update_task(task_id: int, task_update: TaskUpdate, db: Session = Depends(get_db)):
    task = db.query(Task).filter(Task.id == task_id).first()
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")
    
    update_data = task_update.dict(exclude_unset=True)
    for field, value in update_data.items():
        setattr(task, field, value)
    
    db.commit()
    db.refresh(task)
    return task

@app.delete("/tasks/{task_id}", dependencies=[Depends(get_token_auth)])
def delete_task(task_id: int, db: Session = Depends(get_db)):
    task = db.query(Task).filter(Task.id == task_id).first()
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")
    
    db.delete(task)
    db.commit()
    return {"message": "Task deleted successfully"}

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)

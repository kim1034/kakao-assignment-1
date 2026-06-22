import os
from pathlib import Path
from typing import Optional

from fastapi import Depends, FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, ConfigDict
from sqlalchemy import Boolean, Column, Integer, String, create_engine, inspect
from sqlalchemy.orm import Session, declarative_base, sessionmaker


def load_env_file() -> None:
    env_path = Path(__file__).with_name(".env.local")
    if not env_path.exists():
        return

    for line in env_path.read_text(encoding="utf-8").splitlines():
        line = line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        key, value = line.split("=", 1)
        os.environ.setdefault(key.strip(), value.strip().strip('"').strip("'"))


load_env_file()

# 구현할 API 목록
# Method  URL          설명
# GET     /todos      전체 Todo 목록 조회
# POST    /todos      새 Todo 생성
# PUT     /todos/{id} Todo 수정
# DELETE  /todos/{id} Todo 삭제

DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./todos.db")

engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()


class Todo(Base):
    __tablename__ = "todos"

    id = Column(Integer, primary_key=True, index=True)
    text = Column(String, nullable=False, index=True)
    date = Column(String, nullable=False, index=True)
    category = Column(String, nullable=False, default="personal")
    is_completed = Column(Boolean, nullable=False, default=False)


class TodoCreate(BaseModel):
    text: str
    date: str
    category: str = "personal"
    is_completed: bool = False


class TodoUpdate(BaseModel):
    text: Optional[str] = None
    date: Optional[str] = None
    category: Optional[str] = None
    is_completed: Optional[bool] = None


class TodoResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    text: str
    date: str
    category: str
    is_completed: bool


def reset_incompatible_schema() -> None:
    inspector = inspect(engine)
    if not inspector.has_table("todos"):
        return

    columns = {column["name"] for column in inspector.get_columns("todos")}
    required_columns = {"id", "text", "date", "category", "is_completed"}
    if not required_columns.issubset(columns):
        Base.metadata.drop_all(bind=engine)


reset_incompatible_schema()
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Todo API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@app.get("/todos", response_model=list[TodoResponse])
def read_todos(db: Session = Depends(get_db)):
    return db.query(Todo).order_by(Todo.date.asc(), Todo.id.asc()).all()


@app.post("/todos", response_model=TodoResponse, status_code=status.HTTP_201_CREATED)
def create_todo(todo: TodoCreate, db: Session = Depends(get_db)):
    db_todo = Todo(**todo.model_dump())
    db.add(db_todo)
    db.commit()
    db.refresh(db_todo)
    return db_todo


@app.put("/todos/{todo_id}", response_model=TodoResponse)
def update_todo(todo_id: int, todo: TodoUpdate, db: Session = Depends(get_db)):
    db_todo = db.get(Todo, todo_id)
    if db_todo is None:
        raise HTTPException(status_code=404, detail="Todo not found")

    for field, value in todo.model_dump(exclude_unset=True).items():
        setattr(db_todo, field, value)

    db.commit()
    db.refresh(db_todo)
    return db_todo


@app.delete("/todos/{todo_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_todo(todo_id: int, db: Session = Depends(get_db)):
    db_todo = db.get(Todo, todo_id)
    if db_todo is None:
        raise HTTPException(status_code=404, detail="Todo not found")

    db.delete(db_todo)
    db.commit()
    return None

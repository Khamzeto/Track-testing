# Быстрый старт

## Локальный запуск

### 1. Запуск Backend (FastAPI)

```bash
cd backend
pip3 install -r requirements.txt
python3 main.py
```

Backend будет доступен на http://localhost:8000

### 2. Запуск Frontend (React)

```bash
cd frontend
npm install
npm start
```

Frontend будет доступен на http://localhost:3000

## Docker запуск

```bash
docker-compose up --build
```

## Функциональность

✅ **Создание задач** - добавление новых задач с заголовком и описанием
✅ **Просмотр задач** - отображение всех задач в красивом интерфейсе
✅ **Изменение статуса** - переключение между pending/in_progress/done
✅ **Редактирование** - изменение заголовка и описания задач
✅ **Удаление** - удаление ненужных задач
✅ **Фильтрация** - фильтр по статусу задач
✅ **Адаптивность** - работает на всех устройствах

## API Endpoints

- `GET /tasks/` - получить все задачи
- `GET /tasks/?status=pending` - фильтр по статусу
- `POST /tasks/` - создать задачу
- `PUT /tasks/{id}` - обновить задачу
- `DELETE /tasks/{id}` - удалить задачу

## Технологии

**Backend:** Python, FastAPI, SQLAlchemy, SQLite, Pydantic
**Frontend:** React, TypeScript, TailwindCSS

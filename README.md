# 🚀 Task Tracker - Менеджер задач

Простое приложение для управления задачами с авторизацией и красивым интерфейсом.

## 🐳 Запуск с Docker (самый простой способ)

```bash
# 1. Запустить все одним командой
docker-compose up --build

# 2. Открыть в браузере
# Frontend: http://localhost:8080
# Backend API: http://localhost:8000
# API Docs: http://localhost:8000/docs

# 3. Войти в систему
# Логин: admin
# Пароль: admin
```

**Остановка:**

```bash
docker-compose down
```

## 💻 Запуск без Docker

### Backend

```bash
# 1. Перейти в папку backend
cd backend

# 2. Создать виртуальное окружение
python3 -m venv .venv
source .venv/bin/activate  # Windows: .venv\Scripts\activate

# 3. Установить зависимости
pip install -r requirements.txt

# 4. Применить миграции БД (из корня проекта)
cd ..
alembic upgrade head

# 5. Вернуться в backend и запустить
cd backend
export API_TOKEN=devtoken
uvicorn main:app --host 0.0.0.0 --port 8000 --reload
```

### Frontend

```bash
# 1. Открыть новый терминал, перейти в frontend
cd frontend

# 2. Установить зависимости
npm install

# 3. Создать .env.local (если ещё нет)
echo "VITE_API_URL=http://localhost:8000" > .env.local

# 4. Запустить
npm run dev
```

### Первый вход

1. Откройте http://localhost:8080
2. Введите:
   - **Логин:** `admin`
   - **Пароль:** `admin`

## 📝 Тесты

```bash
cd backend
source .venv/bin/activate
pytest
```

## 📚 API Документация

После запуска бэкенда доступна интерактивная документация:

- **Swagger:** http://localhost:8000/docs
- **ReDoc:** http://localhost:8000/redoc

## 🔐 Авторизация

После входа через форму (`admin`/`admin`), токен сохраняется автоматически и используется для всех запросов к API.

## 🛠 Технологии

- **Backend:** Python, FastAPI, SQLAlchemy, SQLite, Alembic
- **Frontend:** React, TypeScript, Vite, Tailwind CSS

## 📁 Структура

```
tracker-proverka/
├── backend/          # FastAPI сервер
├── frontend/         # React приложение
├── alembic/          # Миграции БД
└── docker-compose.yml
```

---

Готово! 🎉

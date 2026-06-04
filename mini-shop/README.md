# Mini Shop

Mini Shop is a simple professional three-page full-stack website:

- Home page with product names, login/signup actions, and a horizontal product slideshow.
- Login/signup page that creates users and stores a JWT token in the browser.
- Dashboard page with a small product form for product name, price, and delivery date.

The frontend is React with Vite. The backend is FastAPI with SQLite, SQLAlchemy, JWT auth, and password hashing.

## Project Structure

```text
mini-shop/
├── backend/
│   ├── app/
│   │   ├── database/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── schemas/
│   │   ├── utils/
│   │   └── main.py
│   ├── requirements.txt
│   └── .env
├── frontend/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## Run Backend

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

The API runs at `http://localhost:8000`.

## Run Frontend

```bash
cd frontend
npm install
npm run dev
```

The website runs at `http://localhost:5173`.

## Hosting Notes

For frontend hosting, set `VITE_API_URL` to your deployed backend URL.

For backend hosting, set these environment variables:

```text
DATABASE_URL=sqlite:///./mini_shop.db
SECRET_KEY=your-long-random-production-secret
ACCESS_TOKEN_EXPIRE_MINUTES=1440
```

For a real production shop, use PostgreSQL or another managed database instead of local SQLite.

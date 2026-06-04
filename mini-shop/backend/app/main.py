from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

load_dotenv()

from app.database.database import Base, engine
from app.models import product, user
from app.routes import auth, products

Base.metadata.create_all(bind=engine)

app = FastAPI(title="Mini Shop API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(products.router)


@app.get("/")
def read_root():
    return {"message": "Mini Shop API is running"}

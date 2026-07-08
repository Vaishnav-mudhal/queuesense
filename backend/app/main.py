from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import text
from app.database.database import Base, engine, get_db
from app.models.user import User
from app.models.shop import Category, Location, Shop
from app.models.queue import QueueUpdate, Checkin, PredictionFeedback, Favorite, Notification
from app.routers import auth, users, shops, categories, locations, queue, feedback, favorites, dashboard, reports, analytics, notifications

Base.metadata.create_all(bind=engine)

app = FastAPI(title="QueueSense API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(users.router)
app.include_router(shops.router)
app.include_router(categories.router)
app.include_router(locations.router)
app.include_router(queue.router)
app.include_router(feedback.router)
app.include_router(favorites.router)
app.include_router(dashboard.router)
app.include_router(reports.router)
app.include_router(analytics.router)
app.include_router(notifications.router)


@app.get("/")
def root():
    return {"message": "QueueSense API is running"}

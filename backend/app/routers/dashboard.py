from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database.database import get_db
from app.models.queue import Checkin, PredictionFeedback
from app.models.shop import Shop
from app.models.user import User

router = APIRouter(prefix="/api/dashboard", tags=["dashboard"])


@router.get("")
def dashboard(db: Session = Depends(get_db)):
    total_shops = db.query(Shop).count()
    total_users = db.query(User).count()
    open_shops = db.query(Shop).filter(Shop.current_status == "Open").count()
    closed_shops = db.query(Shop).filter(Shop.current_status == "Closed").count()
    avg_wait = db.query(PredictionFeedback).with_entities((PredictionFeedback.predicted_time + PredictionFeedback.actual_time) / 2).scalar()
    return {
        "total_shops": total_shops,
        "total_users": total_users,
        "open_shops": open_shops,
        "closed_shops": closed_shops,
        "average_waiting_time": int(avg_wait or 0),
        "most_visited_shops": db.query(Shop.shop_name).limit(5).all(),
        "daily_checkins": db.query(Checkin).count(),
    }

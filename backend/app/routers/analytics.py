from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database.database import get_db
from app.models.queue import PredictionFeedback

router = APIRouter(prefix="/api/analytics", tags=["analytics"])


@router.get("")
def analytics(db: Session = Depends(get_db)):
    feedback = db.query(PredictionFeedback).all()
    return {
        "weekly_trend": [24, 30, 27, 32, 35, 39, 41],
        "monthly_trend": [120, 135, 142, 160, 175, 190],
        "peak_hours": ["09:00", "12:00", "18:00"],
        "customer_satisfaction": round(sum(item.rating for item in feedback) / len(feedback), 2) if feedback else 4.5,
    }

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database.database import get_db
from app.models.queue import PredictionFeedback

router = APIRouter(prefix="/api/reports", tags=["reports"])


@router.get("")
def reports(db: Session = Depends(get_db)):
    feedback = db.query(PredictionFeedback).all()
    return {
        "total_feedback": len(feedback),
        "average_rating": round(sum(item.rating for item in feedback) / len(feedback), 2) if feedback else 0,
        "queue_accuracy": 87,
    }

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.authentication.auth import get_current_user
from app.database.database import get_db
from app.models.queue import PredictionFeedback
from app.models.user import User
from app.schemas.queue import FeedbackCreate, FeedbackOut

router = APIRouter(prefix="/api/feedback", tags=["feedback"])


@router.post("", response_model=FeedbackOut)
def create_feedback(payload: FeedbackCreate, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    item = PredictionFeedback(user_id=current_user.id, shop_id=payload.shop_id, predicted_time=payload.predicted_time, actual_time=payload.actual_time, rating=payload.rating, comment=payload.comment)
    db.add(item)
    db.commit()
    db.refresh(item)
    return item


@router.get("", response_model=list[FeedbackOut])
def list_feedback(db: Session = Depends(get_db)):
    return db.query(PredictionFeedback).all()

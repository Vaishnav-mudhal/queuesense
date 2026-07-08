from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.authentication.auth import get_current_user
from app.database.database import get_db
from app.models.queue import Notification
from app.models.user import User

router = APIRouter(prefix="/api/notifications", tags=["notifications"])


@router.get("")
def notifications(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    return db.query(Notification).filter(Notification.user_id == current_user.id).all()

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.authentication.auth import get_current_user
from app.database.database import get_db
from app.models.queue import QueueUpdate
from app.models.shop import Shop
from app.models.user import User
from app.schemas.queue import QueueUpdateCreate, QueueUpdateOut
from app.services.prediction import PredictionService

router = APIRouter(prefix="/api/queue", tags=["queue"])
predictor = PredictionService()


@router.get("", response_model=list[QueueUpdateOut])
def queue(db: Session = Depends(get_db)):
    return db.query(QueueUpdate).all()


@router.post("/update", response_model=QueueUpdateOut)
def update_queue(payload: QueueUpdateCreate, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    shop = db.query(Shop).filter(Shop.id == payload.shop_id).first()
    if not shop:
        raise HTTPException(status_code=404, detail="Shop not found")
    estimated = predictor.predict_wait_time(payload.current_queue, shop.average_service_time, payload.staff_available)
    item = QueueUpdate(shop_id=payload.shop_id, current_queue=payload.current_queue, estimated_wait_time=estimated, staff_available=payload.staff_available)
    db.add(item)
    db.commit()
    db.refresh(item)
    return item

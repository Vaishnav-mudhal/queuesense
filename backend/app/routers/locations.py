from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database.database import get_db
from app.models.shop import Location
from app.schemas.shop import LocationOut

router = APIRouter(prefix="/api/locations", tags=["locations"])


@router.get("", response_model=list[LocationOut])
def locations(db: Session = Depends(get_db)):
    return db.query(Location).all()

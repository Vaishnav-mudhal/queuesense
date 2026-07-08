from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.authentication.auth import get_current_user
from app.database.database import get_db
from app.models.queue import Favorite
from app.models.user import User

router = APIRouter(prefix="/api/favorites", tags=["favorites"])


@router.post("")
def add_favorite(shop_id: int, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    favorite = Favorite(user_id=current_user.id, shop_id=shop_id)
    db.add(favorite)
    db.commit()
    return {"message": "Added to favorites"}


@router.delete("/{favorite_id}")
def remove_favorite(favorite_id: int, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    item = db.query(Favorite).filter(Favorite.id == favorite_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Favorite not found")
    db.delete(item)
    db.commit()
    return {"message": "Removed from favorites"}

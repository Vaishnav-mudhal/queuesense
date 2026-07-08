from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.authentication.auth import get_current_user
from app.crud.shop import list_categories
from app.database.database import get_db
from app.models.shop import Category
from app.models.user import User
from app.schemas.shop import CategoryOut

router = APIRouter(prefix="/api/categories", tags=["categories"])


@router.get("", response_model=list[CategoryOut])
def categories(db: Session = Depends(get_db)):
    return list_categories(db)


@router.post("", response_model=CategoryOut)
def create_category(payload: CategoryOut, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    item = Category(category_name=payload.category_name, icon=payload.icon)
    db.add(item)
    db.commit()
    db.refresh(item)
    return item

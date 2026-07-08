from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.authentication.auth import get_current_user
from app.crud.shop import create_shop, get_shop, list_shops
from app.database.database import get_db
from app.models.shop import Shop
from app.models.user import User
from app.schemas.shop import ShopCreate, ShopOut

router = APIRouter(prefix="/api/shops", tags=["shops"])


@router.get("", response_model=list[ShopOut])
def get_shops(category_id: int | None = None, city: str | None = None, db: Session = Depends(get_db)):
    return list_shops(db, category_id=category_id, city=city)


@router.get("/{shop_id}", response_model=ShopOut)
def get_single_shop(shop_id: int, db: Session = Depends(get_db)):
    shop = get_shop(db, shop_id)
    if not shop:
        raise HTTPException(status_code=404, detail="Shop not found")
    return shop


@router.post("", response_model=ShopOut)
def create_new_shop(payload: ShopCreate, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    shop = Shop(owner_id=current_user.id, **payload.model_dump())
    return create_shop(db, shop)


@router.put("/{shop_id}", response_model=ShopOut)
def update_shop(shop_id: int, payload: ShopCreate, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    shop = get_shop(db, shop_id)
    if not shop:
        raise HTTPException(status_code=404, detail="Shop not found")
    if current_user.role != "admin" and shop.owner_id != current_user.id:
        raise HTTPException(status_code=403, detail="Permission denied")
    for field, value in payload.model_dump().items():
        setattr(shop, field, value)
    db.commit()
    db.refresh(shop)
    return shop

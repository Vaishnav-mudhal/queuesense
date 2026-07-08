from sqlalchemy.orm import Session
from app.models.shop import Shop, Category, Location


def list_shops(db: Session, category_id: int | None = None, city: str | None = None):
    query = db.query(Shop)
    if category_id:
        query = query.filter(Shop.category_id == category_id)
    if city:
        location_ids = db.query(Location.id).filter(Location.city.ilike(f"%{city}%"))
        query = query.filter(Shop.location_id.in_(location_ids))
    return query.all()


def get_shop(db: Session, shop_id: int):
    return db.query(Shop).filter(Shop.id == shop_id).first()


def create_shop(db: Session, shop: Shop):
    db.add(shop)
    db.commit()
    db.refresh(shop)
    return shop


def list_categories(db: Session):
    return db.query(Category).all()


def list_locations(db: Session):
    return db.query(Location).all()

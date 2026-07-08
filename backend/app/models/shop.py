from sqlalchemy import Column, Integer, String, DateTime, Text, ForeignKey, Float
from sqlalchemy.sql import func
from app.database.database import Base


class Category(Base):
    __tablename__ = "categories"
    id = Column(Integer, primary_key=True, index=True)
    category_name = Column(String(100), unique=True, nullable=False)
    icon = Column(String(50), nullable=True)


class Location(Base):
    __tablename__ = "locations"
    id = Column(Integer, primary_key=True, index=True)
    city = Column(String(100), nullable=False)
    area = Column(String(100), nullable=False)
    pincode = Column(String(20), nullable=True)
    latitude = Column(Float, nullable=True)
    longitude = Column(Float, nullable=True)


class Shop(Base):
    __tablename__ = "shops"
    id = Column(Integer, primary_key=True, index=True)
    owner_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    shop_name = Column(String(150), nullable=False)
    category_id = Column(Integer, ForeignKey("categories.id"), nullable=False)
    location_id = Column(Integer, ForeignKey("locations.id"), nullable=False)
    address = Column(String(255), nullable=False)
    description = Column(Text, nullable=True)
    opening_time = Column(String(20), default="09:00")
    closing_time = Column(String(20), default="21:00")
    average_service_time = Column(Integer, default=12)
    max_capacity = Column(Integer, default=30)
    current_status = Column(String(20), default="Open")
    approval_status = Column(String(20), default="Pending")
    created_at = Column(DateTime(timezone=True), server_default=func.now())

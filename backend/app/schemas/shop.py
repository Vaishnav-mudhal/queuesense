from pydantic import BaseModel, Field
from typing import Optional


class CategoryOut(BaseModel):
    id: int
    category_name: str
    icon: Optional[str] = None

    class Config:
        from_attributes = True


class LocationOut(BaseModel):
    id: int
    city: str
    area: str
    pincode: Optional[str] = None
    latitude: Optional[float] = None
    longitude: Optional[float] = None

    class Config:
        from_attributes = True


class ShopCreate(BaseModel):
    shop_name: str = Field(..., min_length=2)
    category_id: int
    location_id: int
    address: str = Field(..., min_length=5)
    description: Optional[str] = None
    opening_time: Optional[str] = "09:00"
    closing_time: Optional[str] = "21:00"
    average_service_time: int = 12
    max_capacity: int = 30
    current_status: str = "Open"


class ShopOut(BaseModel):
    id: int
    owner_id: int
    shop_name: str
    category_id: int
    location_id: int
    address: str
    description: Optional[str] = None
    opening_time: str
    closing_time: str
    average_service_time: int
    max_capacity: int
    current_status: str
    approval_status: str

    class Config:
        from_attributes = True

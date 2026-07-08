from pydantic import BaseModel, Field
from typing import Optional


class QueueUpdateCreate(BaseModel):
    shop_id: int
    current_queue: int = Field(..., ge=0)
    staff_available: int = Field(..., ge=1)


class QueueUpdateOut(BaseModel):
    id: int
    shop_id: int
    current_queue: int
    estimated_wait_time: int
    staff_available: int

    class Config:
        from_attributes = True


class FeedbackCreate(BaseModel):
    shop_id: int
    predicted_time: int
    actual_time: int
    rating: int = Field(..., ge=1, le=5)
    comment: Optional[str] = None


class FeedbackOut(BaseModel):
    id: int
    shop_id: int
    predicted_time: int
    actual_time: int
    rating: int
    comment: Optional[str] = None

    class Config:
        from_attributes = True

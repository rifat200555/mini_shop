from datetime import date
from decimal import Decimal

from pydantic import BaseModel, Field


class ProductRequestCreate(BaseModel):
    product_name: str = Field(min_length=2, max_length=180)
    price: Decimal = Field(gt=0, max_digits=10, decimal_places=2)
    delivery_date: date


class ProductRequestOut(BaseModel):
    id: int
    product_name: str
    price: Decimal
    delivery_date: date
    user_id: int

    class Config:
        from_attributes = True

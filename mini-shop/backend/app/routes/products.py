from fastapi import APIRouter, Depends, Header, HTTPException, status
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.models.product import ProductRequest
from app.models.user import User
from app.schemas.product_schema import ProductRequestCreate, ProductRequestOut
from app.utils.security import decode_access_token

router = APIRouter(prefix="/products", tags=["products"])


def get_current_user(
    authorization: str | None = Header(default=None),
    db: Session = Depends(get_db),
) -> User:
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Missing token")

    user_id = decode_access_token(authorization.replace("Bearer ", "", 1))
    if not user_id:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid token")

    user = db.query(User).filter(User.id == int(user_id)).first()
    if not user:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="User not found")
    return user


@router.post("/", response_model=ProductRequestOut, status_code=status.HTTP_201_CREATED)
def create_product_request(
    payload: ProductRequestCreate,
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    product_request = ProductRequest(**payload.model_dump(), user_id=user.id)
    db.add(product_request)
    db.commit()
    db.refresh(product_request)
    return product_request


@router.get("/", response_model=list[ProductRequestOut])
def list_product_requests(
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    return (
        db.query(ProductRequest)
        .filter(ProductRequest.user_id == user.id)
        .order_by(ProductRequest.created_at.desc())
        .all()
    )

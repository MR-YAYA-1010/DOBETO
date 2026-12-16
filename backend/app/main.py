from decimal import Decimal

from fastapi import FastAPI, HTTPException, Query
from pydantic import BaseModel
from sqlalchemy import text
from sqlalchemy.exc import SQLAlchemyError

from .database import engine

app = FastAPI(title="DoBeto API")


class ProductResponse(BaseModel):
    prod_id: int
    product_name: str
    price: Decimal
    stock: int


@app.get("/health")
def health():
    return {"status": "ok"}


@app.get("/products", response_model=list[ProductResponse])
def list_products(
    limit: int = Query(default=20, ge=1, le=100),
    offset: int = Query(default=0, ge=0),
):
    query = text("""
        SELECT prod_id, product_name, price, stock
        FROM public.product
        WHERE status = :status
        ORDER BY prod_id
        LIMIT :limit OFFSET :offset
    """)

    try:
        with engine.connect() as connection:
            rows = connection.execute(
                query,
                {"status": "ACTIVE", "limit": limit, "offset": offset},
            ).mappings().all()
    except SQLAlchemyError:
        raise HTTPException(
            status_code=503,
            detail="Products are temporarily unavailable.",
        ) from None

    return [ProductResponse.model_validate(row) for row in rows]
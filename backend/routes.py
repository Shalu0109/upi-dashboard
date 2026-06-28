# routes.py - API endpoint definitions
# WHY separate from main.py: keeps routes clean, main.py just mounts them

from fastapi import APIRouter, HTTPException
from models import UpdateCategoryRequest
from services import compute_summary, update_transaction_category
from data import transactions_db

router = APIRouter()


@router.get("/transactions")
def get_transactions():
    """Return all 15 transactions with their current categories."""
    return transactions_db


@router.put("/transactions/{txn_id}")
def update_category(txn_id: int, body: UpdateCategoryRequest):
    """
    User changed the category dropdown → update in memory.
    Returns updated transaction or 404.
    """
    updated = update_transaction_category(transactions_db, txn_id, body.category)
    if not updated:
        raise HTTPException(status_code=404, detail="Transaction not found")
    return updated


@router.get("/summary")
def get_summary():
    """
    Run the reducer over all transactions and return aggregated metrics.
    Frontend uses this for the analytics progress bars.
    """
    return compute_summary(transactions_db)

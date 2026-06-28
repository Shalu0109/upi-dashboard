from pydantic import BaseModel
from typing import Optional

# Transaction model - represents one UPI transaction
class Transaction(BaseModel):
    id: int
    message: str
    amount: float          # positive = income, negative = expense
    category: str
    expected_savings: Optional[float] = None  # only for cashback/reward txns

# Request body when user updates a category via dropdown
class UpdateCategoryRequest(BaseModel):
    category: str

# Summary returned by /summary endpoint
class Summary(BaseModel):
    total_income: float
    total_expense: float
    food: float
    travel: float
    salary: float
    misc: float
    shopping: float

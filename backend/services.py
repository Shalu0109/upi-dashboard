# services.py - All business logic lives here (not in routes, not in frontend)
# WHY: Separation of concerns. Routes just call service functions.

from models import Transaction, Summary


def compute_summary(transactions: list[Transaction]) -> Summary:
    """
    Reducer: walks every transaction and accumulates totals.
    Positive amount = income, negative = expense.
    """
    total_income = 0.0
    total_expense = 0.0
    food = 0.0
    travel = 0.0
    salary = 0.0
    misc = 0.0
    shopping = 0.0

    for txn in transactions:
        if txn.amount > 0:
            total_income += txn.amount
        else:
            total_expense += abs(txn.amount)

        # Accumulate per category (only expenses for spending categories)
        cat = txn.category
        amt = abs(txn.amount)

        if cat == "Food":
            food += amt
        elif cat == "Travel":
            travel += amt
        elif cat == "Salary":
            salary += txn.amount  # salary is always positive
        elif cat == "Shopping":
            shopping += amt
        else:
            # Misc covers both unknown expenses AND non-salary income (like cashback)
            if txn.amount < 0:
                misc += amt

    return Summary(
        total_income=round(total_income, 2),
        total_expense=round(total_expense, 2),
        food=round(food, 2),
        travel=round(travel, 2),
        salary=round(salary, 2),
        misc=round(misc, 2),
        shopping=round(shopping, 2),
    )


def update_transaction_category(
    transactions: list[Transaction], txn_id: int, new_category: str
) -> Transaction | None:
    """
    Find a transaction by id and update its category in-place.
    Returns the updated transaction or None if not found.
    """
    for txn in transactions:
        if txn.id == txn_id:
            txn.category = new_category
            return txn
    return None

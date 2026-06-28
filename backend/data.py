# data.py - In-memory transaction store
# WHY no DB: Interview constraint. A Python list acts as our "database".
# Parser runs here at import time so categories are always pre-assigned.

from parser import categorize, calculate_expected_savings
from models import Transaction

# Raw seed data - realistic UPI transaction messages
RAW_TRANSACTIONS = [
    {"id": 1,  "message": "Paid ₹250 to Zomato",               "amount": -250},
    {"id": 2,  "message": "Paid ₹500 to Swiggy",               "amount": -500},
    {"id": 3,  "message": "Paid ₹180 Uber Ride",               "amount": -180},
    {"id": 4,  "message": "Received ₹42000 Salary from Company","amount": 42000},
    {"id": 5,  "message": "Received ₹2000 from Rahul",          "amount": 2000},
    {"id": 6,  "message": "Paid ₹1000 Amazon",                  "amount": -1000},
    {"id": 7,  "message": "Paid ₹600 Ola Ride",                 "amount": -600},
    {"id": 8,  "message": "Paid ₹450 Starbucks Cashback",       "amount": -450},
    {"id": 9,  "message": "Paid ₹700 Blinkit Groceries",        "amount": -700},
    {"id": 10, "message": "Received ₹500 Cashback Reward",      "amount": 500},
    {"id": 11, "message": "Paid ₹1200 Flipkart Shopping",       "amount": -1200},
    {"id": 12, "message": "Paid ₹350 Swiggy Instamart",         "amount": -350},
    {"id": 13, "message": "Received ₹3000 Reward Partner Bonus","amount": 3000},
    {"id": 14, "message": "Paid ₹800 Myntra Fashion",           "amount": -800},
    {"id": 15, "message": "Paid ₹220 Uber Auto",                "amount": -220},
]

def build_transactions() -> list[Transaction]:
    """
    Parse each raw transaction: assign category + expected_savings.
    Returns a list of Transaction objects stored in memory.
    """
    transactions = []
    for raw in RAW_TRANSACTIONS:
        txn = Transaction(
            id=raw["id"],
            message=raw["message"],
            amount=raw["amount"],
            category=categorize(raw["message"]),
            expected_savings=calculate_expected_savings(raw["message"], raw["amount"]),
        )
        transactions.append(txn)
    return transactions

# This list is the single source of truth - imported by routes and services
transactions_db: list[Transaction] = build_transactions()

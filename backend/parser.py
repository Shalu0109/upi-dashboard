# parser.py - Keyword-based category assignment
# Runs automatically on startup to tag every transaction

# WHY: We want auto-categorization so users don't manually tag everything.
# We use a simple keyword dict - easy to explain and extend.

KEYWORD_MAP = {
    "zomato": "Food",
    "swiggy": "Food",
    "blinkit": "Food",
    "starbucks": "Food",
    "uber": "Travel",
    "ola": "Travel",
    "salary": "Salary",
    "company": "Salary",
    "amazon": "Shopping",
    "flipkart": "Shopping",
    "myntra": "Shopping",
}

# Keywords that trigger expected_savings calculation
SAVINGS_KEYWORDS = ["cashback", "reward", "reward partner"]

SAVINGS_RATE = 0.05  # 5% assumed savings


def categorize(message: str) -> str:
    """
    Scan the message for known keywords (case-insensitive).
    Return the matched category or 'Misc' as fallback.
    """
    lower_msg = message.lower()
    for keyword, category in KEYWORD_MAP.items():
        if keyword in lower_msg:
            return category
    return "Misc"


def calculate_expected_savings(message: str, amount: float) -> float | None:
    """
    If the message contains a cashback/reward keyword,
    return 5% of the absolute transaction amount as projected savings.
    Otherwise return None.
    """
    lower_msg = message.lower()
    for keyword in SAVINGS_KEYWORDS:
        if keyword in lower_msg:
            return round(abs(amount) * SAVINGS_RATE, 2)
    return None

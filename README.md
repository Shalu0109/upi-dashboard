# 🏦 UPI Transaction Dashboard

A full-stack banking statement dashboard that parses UPI transactions, auto-categorizes them with keyword matching, and visualizes spending analytics.

---

## 🚀 Quick Start

### Backend (FastAPI)

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
# Runs at http://localhost:8000
# Auto-docs at http://localhost:8000/docs
```

### Frontend (React + Vite)

```bash
cd frontend
npm install
npm run dev
# Runs at http://localhost:5173
```

---

## 🏗️ Architecture

```
project/
├── backend/
│   ├── main.py        # FastAPI app + CORS setup
│   ├── routes.py      # API route handlers (thin layer)
│   ├── services.py    # Business logic: reducer, category update
│   ├── parser.py      # Keyword-based auto-categorization
│   ├── data.py        # In-memory transaction store (list)
│   ├── models.py      # Pydantic data models
│   └── requirements.txt
│
└── frontend/
    └── src/
        ├── pages/Dashboard.jsx        # Main page: fetches + renders everything
        ├── components/
        │   ├── SummaryCard.jsx        # Income/Expense stat tile
        │   ├── ProgressBar.jsx        # Category spending bar
        │   ├── TransactionCard.jsx    # Single transaction row
        │   └── CategoryDropdown.jsx   # Re-categorize dropdown
        └── services/api.js            # All Axios calls (centralized)
```

---

## 🔌 API Reference

| Method | Endpoint              | Description                        |
|--------|-----------------------|------------------------------------|
| GET    | `/transactions`       | Returns all 15 transactions        |
| PUT    | `/transactions/{id}`  | Update category for a transaction  |
| GET    | `/summary`            | Returns aggregated analytics JSON  |

### Sample Summary Response
```json
{
  "total_income": 47500,
  "total_expense": 6000,
  "food": 2200,
  "travel": 1000,
  "salary": 42000,
  "misc": 0,
  "shopping": 3000
}
```

---

## 🧠 Key Design Decisions (for Viva)

### Why no database?
Interview constraint — Python list acts as in-memory store. Resets on restart. Simple, zero config.

### Why is all logic in the backend?
Frontend only renders. Business logic (categorization, savings calc, summary) lives in `services.py` and `parser.py`. This follows separation of concerns.

### How does auto-categorization work?
`parser.py` has a `KEYWORD_MAP` dict. On startup, `data.py` calls `categorize(message)` for every transaction. It lowercases the message and checks if any keyword is present. O(n*k) — simple and readable.

### How does Expected Savings work?
If the message contains "cashback", "reward", or "reward partner", `calculate_expected_savings()` returns 5% of `abs(amount)`. Backend stores this; frontend renders it in green.

### How do progress bars work?
`width = categoryAmount / totalExpense`. Converted to a percentage in `ProgressBar.jsx`. Capped at 100%.

### Why `Promise.all` in Dashboard.jsx?
Fires both API calls simultaneously instead of sequentially. Reduces initial load time by ~50%.

---

## ❓ Possible Viva Questions

**Q: What happens if two users update the same transaction?**
A: Last write wins — in-memory list has no concurrency control. For production, we'd use a DB with row-level locking.

**Q: Why FastAPI over Flask?**
A: FastAPI gives us automatic `/docs` (Swagger UI), type validation via Pydantic, and async support out of the box.

**Q: How would you persist data?**
A: Replace the `transactions_db` list in `data.py` with SQLite + SQLAlchemy or PostgreSQL. Minimal code change since services layer is already abstracted.

**Q: What does CORS middleware do?**
A: Allows the React app (port 5173) to call the FastAPI backend (port 8000). Without it, the browser blocks cross-origin requests.

**Q: Why is `expected_savings` `Optional`?**
A: Most transactions don't have cashback. `None` means "not applicable" — cleaner than returning `0`.

**Q: How would you scale this?**
A: Add Redis for caching the summary, a message queue for real-time UPI webhooks, and a proper DB. The service layer is already decoupled for this.

---

## 🔧 Possible Improvements

- Add date/time to transactions for chronological sorting
- Search and filter transactions
- Charts (pie chart for category breakdown) using Recharts
- Export as CSV/PDF
- Real UPI webhook integration
- Authentication with JWT

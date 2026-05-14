import json
import uuid
from datetime import datetime
from pathlib import Path

DB_PATH = Path(__file__).parent / "expenses.json"

def _load():
    if not DB_PATH.exists():
        return []
    with open(DB_PATH, "r") as f:
        return json.load(f)

def _save(data):
    with open(DB_PATH, "w") as f:
        json.dump(data, f, indent=2)

def add_expense(merchant, amount, date, category, raw_text):
    expenses = _load()
    record = {
        "id":         str(uuid.uuid4()),
        "merchant":   merchant,
        "amount":     amount,
        "date":       date or datetime.today().strftime("%Y-%m-%d"),
        "category":   category,
        "raw_text":   raw_text,
        "created_at": datetime.utcnow().isoformat(),
    }
    expenses.append(record)
    _save(expenses)
    return record

def get_all():
    return _load()

def update_category(expense_id, category):
    expenses = _load()
    for exp in expenses:
        if exp["id"] == expense_id:
            exp["category"] = category
            _save(expenses)
            return exp
    return None

def delete_expense(expense_id):
    expenses = _load()
    new = [e for e in expenses if e["id"] != expense_id]
    if len(new) == len(expenses):
        return False
    _save(new)
    return True

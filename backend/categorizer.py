MERCHANT_MAP = {
    "domino": "Food", "pizza": "Food", "pizzo": "Food", "dornino": "Food",
    "mcdonald": "Food", "kfc": "Food", "subway": "Food",
    "zomato": "Food", "swiggy": "Food", "burger": "Food",
    "blinkit": "Groceries", "bigbasket": "Groceries", "dmart": "Groceries",
    "uber": "Travel", "ola": "Travel", "rapido": "Travel",
    "irctc": "Travel", "makemytrip": "Travel", "redbus": "Travel",
    "amazon": "Shopping", "flipkart": "Shopping", "myntra": "Shopping",
    "netflix": "Entertainment", "spotify": "Entertainment", "hotstar": "Entertainment",
    "airtel": "Utilities", "jio": "Utilities", "electricity": "Utilities",
    "apollo": "Health", "medplus": "Health", "netmeds": "Health", "1mg": "Health",
}

KEYWORD_RULES = {
    "Food":          ["restaurant", "cafe", "food", "burger", "coffee", "lunch", "dinner", "pizza", "pizzo"],
    "Travel":        ["taxi", "cab", "auto", "bus", "train", "flight", "petrol", "fuel"],
    "Groceries":     ["grocery", "supermarket", "vegetables", "fruits", "milk"],
    "Shopping":      ["mall", "store", "shop", "purchase", "retail"],
    "Entertainment": ["movie", "cinema", "game", "ticket", "show"],
    "Utilities":     ["bill", "recharge", "electricity", "water", "broadband", "mobile"],
    "Health":        ["pharmacy", "medicine", "hospital", "clinic", "doctor"],
}

def categorize(merchant, raw_text):
    merchant_lower = merchant.lower()
    for key, category in MERCHANT_MAP.items():
        if key in merchant_lower:
            return category
    text_lower = raw_text.lower()
    for category, keywords in KEYWORD_RULES.items():
        for kw in keywords:
            if kw in text_lower:
                return category
    return "Other"

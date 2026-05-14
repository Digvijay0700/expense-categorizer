from flask import Flask, request, jsonify
from flask_cors import CORS
import ocr
import categorizer
import storage

app = Flask(__name__)
CORS(app)

ALLOWED_EXTENSIONS = {"png", "jpg", "jpeg", "webp", "bmp", "tiff"}
MAX_FILE_SIZE = 10 * 1024 * 1024

def _allowed(filename):
    return "." in filename and filename.rsplit(".", 1)[1].lower() in ALLOWED_EXTENSIONS

@app.route("/api/upload", methods=["POST"])
def upload():
    if "file" not in request.files:
        return jsonify({"error": "No file provided"}), 400
    file = request.files["file"]
    if not file.filename or not _allowed(file.filename):
        return jsonify({"error": "Invalid file type"}), 400
    image_bytes = file.read()
    if len(image_bytes) > MAX_FILE_SIZE:
        return jsonify({"error": "File too large (max 10 MB)"}), 400
    try:
        raw_text = ocr.extract_text(image_bytes)
    except Exception as e:
        return jsonify({"error": f"OCR failed: {str(e)}"}), 500
    if not raw_text:
        return jsonify({"error": "Could not extract text from image"}), 422
    fields = ocr.parse_fields(raw_text)
    merchant = fields["merchant"] or "Unknown"
    amount   = fields["amount"]
    date     = fields["date"]
    if amount is not None and amount <= 0:
        return jsonify({"error": "Parsed amount is invalid"}), 422
    category = categorizer.categorize(merchant, raw_text)
    record = storage.add_expense(merchant, amount, date, category, raw_text)
    return jsonify({"expense": record, "raw_text": raw_text}), 201

@app.route("/api/expenses", methods=["GET"])
def get_expenses():
    return jsonify(storage.get_all())

@app.route("/api/expenses/<expense_id>", methods=["PATCH"])
def update_expense(expense_id):
    data = request.get_json()
    if not data or "category" not in data:
        return jsonify({"error": "Provide a category field"}), 400
    updated = storage.update_category(expense_id, data["category"])
    if not updated:
        return jsonify({"error": "Expense not found"}), 404
    return jsonify(updated)

@app.route("/api/expenses/<expense_id>", methods=["DELETE"])
def delete_expense(expense_id):
    ok = storage.delete_expense(expense_id)
    if not ok:
        return jsonify({"error": "Expense not found"}), 404
    return jsonify({"deleted": expense_id})

@app.route("/api/summary", methods=["GET"])
def summary():
    expenses = storage.get_all()
    totals = {}
    for e in expenses:
        if e["amount"] is not None:
            cat = e["category"]
            totals[cat] = round(totals.get(cat, 0) + e["amount"], 2)
    total_spend = round(sum(totals.values()), 2)
    biggest = max(totals, key=totals.get) if totals else None
    return jsonify({
        "by_category": totals,
        "total_spend": total_spend,
        "biggest_category": biggest,
        "biggest_amount": totals.get(biggest) if biggest else 0,
    })

if __name__ == "__main__":
    app.run(debug=True, port=8000)

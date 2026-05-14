from PIL import Image, ImageDraw
import os

os.makedirs("test_images", exist_ok=True)

receipts = [
    {
        "filename": "zomato_food.png",
        "lines": [
            "Zomato",
            "Order #ZOM-98234",
            "",
            "Butter Chicken x1       Rs. 280",
            "Garlic Naan x2          Rs. 80",
            "Delivery Charge         Rs. 30",
            "",
            "Total Amount: Rs. 390.00",
            "Date: 12/05/2026",
            "Payment: UPI",
        ]
    },
    {
        "filename": "uber_travel.png",
        "lines": [
            "Uber India",
            "Trip Receipt",
            "",
            "From: Andheri Station",
            "To: BKC Office",
            "Distance: 8.2 km",
            "",
            "Amount: Rs. 245.00",
            "Date: 10/05/2026",
            "Payment: Paytm Wallet",
        ]
    },
    {
        "filename": "dmart_grocery.png",
        "lines": [
            "DMart",
            "Customer Receipt",
            "",
            "Amul Milk 1L x2         Rs. 56",
            "Bread                   Rs. 35",
            "Rice 5kg                Rs. 320",
            "Vegetables              Rs. 120",
            "",
            "Total: Rs. 531.00",
            "Date: 09/05/2026",
        ]
    },
    {
        "filename": "amazon_shopping.png",
        "lines": [
            "Amazon India",
            "Order Confirmation",
            "",
            "boAt Earphones          Rs. 1299",
            "USB Cable               Rs. 199",
            "",
            "Subtotal:               Rs. 1498",
            "Delivery:               Rs. 0",
            "Total Amount: Rs. 1498.00",
            "Date: 08/05/2026",
        ]
    },
    {
        "filename": "apollo_health.png",
        "lines": [
            "Apollo Pharmacy",
            "Bill No: APL-3321",
            "",
            "Crocin 500mg x2         Rs. 28",
            "Vitamin C Tablets       Rs. 150",
            "Bandage                 Rs. 45",
            "",
            "Total Amount: Rs. 223.00",
            "Date: 07/05/2026",
            "GSTIN: 27AAACI...",
        ]
    },
    {
        "filename": "airtel_utility.png",
        "lines": [
            "Airtel Payments",
            "Recharge Receipt",
            "",
            "Mobile: 98XXXXXXXX",
            "Plan: 84 Days Unlimited",
            "",
            "Amount: Rs. 479.00",
            "Date: 06/05/2026",
            "Txn ID: AIR2026050612",
            "Status: SUCCESS",
        ]
    },
    {
        "filename": "netflix_entertainment.png",
        "lines": [
            "Netflix India",
            "Subscription Invoice",
            "",
            "Plan: Mobile HD",
            "Billing Period:",
            "May 2026 - Jun 2026",
            "",
            "Amount: Rs. 149.00",
            "Date: 01/05/2026",
            "Auto-renewed",
        ]
    },
    {
        "filename": "swiggy_food.png",
        "lines": [
            "Swiggy",
            "Order #SWG-44821",
            "",
            "Masala Dosa x2          Rs. 180",
            "Filter Coffee x2        Rs. 80",
            "Packaging               Rs. 10",
            "Delivery Fee            Rs. 40",
            "",
            "Total: Rs. 310.00",
            "Date: 13/05/2026",
        ]
    },
]

for r in receipts:
    img = Image.new("RGB", (520, 380), color="white")
    d = ImageDraw.Draw(img)

    # Header bar
    d.rectangle([0, 0, 520, 50], fill="#1a1a2e")
    d.text((20, 14), r["lines"][0], fill="white")

    # Body lines
    y = 65
    for line in r["lines"][1:]:
        d.text((25, y), line, fill="black")
        y += 26

    # Footer
    d.rectangle([0, 340, 520, 380], fill="#f0f0f0")
    d.text((25, 354), "Thank you for your purchase!", fill="#555555")

    path = os.path.join("test_images", r["filename"])
    img.save(path)
    print(f"Created: {path}")

print(f"\nDone! {len(receipts)} test images saved in test_images/")

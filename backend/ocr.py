import re
import pytesseract
from PIL import Image, ImageFilter, ImageEnhance
import io

def extract_text(image_bytes):
    image = Image.open(io.BytesIO(image_bytes))
    image = image.convert("L")
    # Enhance contrast for handwritten text
    image = ImageEnhance.Contrast(image).enhance(2.0)
    image = ImageEnhance.Sharpness(image).enhance(2.0)
    # Upscale small images for better OCR
    w, h = image.size
    if w < 1000:
        image = image.resize((w * 2, h * 2), Image.LANCZOS)
    text = pytesseract.image_to_string(image, lang="eng", config="--psm 6")
    return text.strip()

def parse_fields(text):
    merchant = _extract_merchant(text)
    amount   = _extract_amount(text)
    date     = _extract_date(text)
    return {"merchant": merchant, "amount": amount, "date": date}

def _extract_merchant(text):
    lines = [l.strip() for l in text.splitlines() if l.strip()]
    return lines[0] if lines else "Unknown"

def _extract_amount(text):
    patterns = [
        r"(?:total|amount|grand\s*total|net\s*amount|bill\s*amount)[^\d]*(\d+(?:[.,]\d{1,2})?)",
        r"(?:₹|rs\.?|inr|z|%|F)\s*(\d{2,}(?:[.,]\d{1,2})?)",
        r"(?:₹|rs\.?|inr)\s*(\d+(?:[.,]\d{1,2})?)",
        r"(\d{2,}[.,]\d{2})",
    ]
    for pattern in patterns:
        match = re.search(pattern, text, re.IGNORECASE)
        if match:
            val = match.group(1).replace(",", "")
            try:
                return float(val)
            except ValueError:
                continue
    return None

def _extract_date(text):
    patterns = [
        r"\b(\d{4}-\d{2}-\d{2})\b",
        r"\b(\d{2}/\d{2}/\d{4})\b",
        r"\b(\d{2}/\d{2}/\d{2})\b",
        r"\b(\d{2}-\d{2}-\d{4})\b",
        r"\b(\d{2}[|/]\d{2}[|/]\d{2,4})\b",
        r"\b(\d{1,2}\s+(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\s+\d{4})\b",
    ]
    for pattern in patterns:
        match = re.search(pattern, text, re.IGNORECASE)
        if match:
            return match.group(1)
    return None

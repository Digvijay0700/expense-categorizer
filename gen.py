from PIL import Image, ImageDraw

img = Image.new('RGB', (600, 400), color='white')
d = ImageDraw.Draw(img)

lines = [
    "Domino's Pizza",
    "",
    "Amount: Rs. 540.00",
    "Date: 14/05/2026",
    "",
    "Thank you!",
]

y = 60
for line in lines:
    d.text((80, y), line, fill='black')
    y += 60

img.save('test_receipt.png')
print('Done! Upload test_receipt.png')

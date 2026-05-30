import json
import os

json_path = r'd:\GOOGLE  Antigravity\Landing Visocial\Visocial_Dich_Vu\src\data\newsData.json'

with open(json_path, 'r', encoding='utf-8') as f:
    data = json.load(f)

# Distinct image IDs related to marketing/tech
images = [
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1533750516457-a7f992034fec?auto=format&fit=crop&w=800&q=80"
]

for i, item in enumerate(data):
    item['img'] = images[i % len(images)]

with open(json_path, 'w', encoding='utf-8') as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print("Updated newsData.json with distinct images!")

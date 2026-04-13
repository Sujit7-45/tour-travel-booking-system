"""One-off helper: build tours_data.json from Tours/tours-data.js"""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
js_path = ROOT / "Tours" / "tours-data.js"
text = js_path.read_text(encoding="utf-8")

pattern = re.compile(
    r"slug:\s*'([^']+)'\s*,\s*name:\s*'((?:[^'\\]|\\.)*)'\s*,\s*"
    r"destination:\s*'([^']+)'\s*,\s*days:\s*(\d+)\s*,\s*price:\s*(\d+)",
    re.DOTALL,
)

tours = []
for m in pattern.finditer(text):
    slug, name, dest, days, price = m.groups()
    name = name.replace("\\'", "'")
    tours.append(
        {
            "slug": slug,
            "name": name,
            "destination": dest,
            "days": int(days),
            "price": int(price),
        }
    )

out = Path(__file__).resolve().parent / "tours_data.json"
out.write_text(json.dumps(tours, indent=2), encoding="utf-8")
print("wrote", out, "count", len(tours))

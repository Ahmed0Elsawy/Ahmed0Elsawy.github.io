"""Compare the portfolio threshold sweep with the source project's CSV."""
import csv
import json
import re
import sys
from pathlib import Path

with open(sys.argv[1], encoding="utf-8-sig") as source:
    rows = list(csv.DictReader(source))

assert len(rows) == 13984
critical = [r for r in rows if r["y_true"] == "Critical"]
assert len(critical) == 54
assert sum(r["y_pred"] == "Critical" for r in critical) == 53
assert sum(r["y_pred"] == "Critical" for r in rows) == 68
assert [r["y_pred"] for r in critical if r["y_pred"] != "Critical"] == ["High"]
html = (Path(__file__).resolve().parents[1] / "index.html").read_text()
counts = json.loads(re.search(r'data-counts="([^"]+)"', html).group(1))
assert len(counts) == 14
for percent, expected in zip(range(5, 71, 5), counts):
    alerts = [r for r in rows if float(r["proba_Critical"]) >= percent / 100]
    correct = sum(r["y_true"] == "Critical" for r in alerts)
    assert [correct, len(alerts) - correct] == expected, percent
print("Verified 13,984 predictions, Critical counts and 14 thresholds.")

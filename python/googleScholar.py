# Script to mirror google scholar webpage to update citations
# June 4, 2023
# Updated: Dec 24, 2026

import requests
from bs4 import BeautifulSoup
from pathlib import Path

url = "https://scholar.google.com/citations?user=sbkVZRsAAAAJ"

response = requests.get(url, timeout=20)
response.raise_for_status()

soup = BeautifulSoup(response.text, "html.parser")

table = soup.select_one("#gsc_rsb_st")

if table is None:
    raise ValueError("Google Scholar table not found")

metrics = table.select("td.gsc_rsb_std")

if len(metrics) != 6:
    raise ValueError("Unexpected Google Scholar table structure")

if not all(cell.get_text(strip=True).isdigit() for cell in metrics):
    raise ValueError("Invalid publication metrics")

output = Path("python/googleScholarTable.html")
output.write_text(str(table), encoding="utf-8")

print("Google Scholar metrics updated successfully")

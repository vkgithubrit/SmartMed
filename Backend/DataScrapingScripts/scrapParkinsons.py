#!/usr/bin/env python3

import json
import fitz  # PyMuPDF
import re
import sys

if len(sys.argv) != 2:
    print("Usage: python scrapParkinsons.py <pdf_path>")
    sys.exit(1)

pdf_path = sys.argv[1]

try:
    pdf_document = fitz.open(pdf_path)
    page = pdf_document.load_page(0)  # first page is enough here
    text = page.get_text("text")
    pdf_document.close()
except Exception as e:
    print(f"Error opening or reading PDF: {e}")
    sys.exit(1)


def extract_value(pattern, text, default=None):
    """
    Returns first regex group match or default.
    Allows negative numbers and decimals.
    """
    try:
        match = re.search(pattern, text)
        if match:
            return match.group(1)
        return default
    except Exception as e:
        print(f"Error extracting value with pattern '{pattern}': {e}")
        return default


results = {}
try:
    # Use keys EXACTLY as your frontend FEATURE_NAMES
    results["MDVP:Fo(Hz)"] = extract_value(r"MDVP:Fo\(Hz\):\s+([-\d\.]+)", text)
    results["MDVP:Fhi(Hz)"] = extract_value(r"MDVP:Fhi\(Hz\):\s+([-\d\.]+)", text)
    results["MDVP:Flo(Hz)"] = extract_value(r"MDVP:Flo\(Hz\):\s+([-\d\.]+)", text)
    results["MDVP:Jitter(%)"] = extract_value(r"MDVP:Jitter\(%\):\s+([-\d\.]+)", text)
    results["MDVP:Jitter(Abs)"] = extract_value(r"MDVP:Jitter\(Abs\):\s+([-\d\.]+)", text)
    results["MDVP:RAP"] = extract_value(r"MDVP:RAP:\s+([-\d\.]+)", text)
    results["MDVP:PPQ"] = extract_value(r"MDVP:PPQ:\s+([-\d\.]+)", text)
    results["Jitter:DDP"] = extract_value(r"Jitter:DDP:\s+([-\d\.]+)", text)
    results["MDVP:Shimmer"] = extract_value(r"MDVP:Shimmer:\s+([-\d\.]+)", text)
    results["MDVP:Shimmer(dB)"] = extract_value(r"MDVP:Shimmer\(dB\):\s+([-\d\.]+)", text)
    results["Shimmer:APQ3"] = extract_value(r"Shimmer:APQ3:\s+([-\d\.]+)", text)
    results["Shimmer:APQ5"] = extract_value(r"Shimmer:APQ5:\s+([-\d\.]+)", text)
    results["MDVP:APQ"] = extract_value(r"MDVP:APQ:\s+([-\d\.]+)", text)
    results["Shimmer:DDA"] = extract_value(r"Shimmer:DDA:\s+([-\d\.]+)", text)
    results["NHR"] = extract_value(r"NHR:\s+([-\d\.]+)", text)
    results["HNR"] = extract_value(r"HNR:\s+([-\d\.]+)", text)
    results["RPDE"] = extract_value(r"RPDE:\s+([-\d\.]+)", text)
    results["DFA"] = extract_value(r"DFA:\s+([-\d\.]+)", text)
    results["spread1"] = extract_value(r"spread1:\s+([-\d\.]+)", text)
    results["spread2"] = extract_value(r"spread2:\s+([-\d\.]+)", text)
    results["D2"] = extract_value(r"D2:\s+([-\d\.]+)", text)
    results["PPE"] = extract_value(r"PPE:\s+([-\d\.]+)", text)

    # 'status' is usually the label/target; you might or might not include it:
    results["status"] = extract_value(r"status:\s+([-\d\.]+)", text)

except Exception as e:
    print(f"Error extracting results: {e}")
    sys.exit(1)

# Output JSON to stdout (Node will parse this)
print(json.dumps(results))

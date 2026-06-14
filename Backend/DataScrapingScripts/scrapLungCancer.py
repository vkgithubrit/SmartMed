import json
import os
import sys

if len(sys.argv) != 2:
    print(json.dumps({
        "success": False,
        "message": "Usage: python scrapLungCancer.py <image_path>"
    }))
    sys.exit(1)

image_path = sys.argv[1]

try:
    if not os.path.exists(image_path):
        print(json.dumps({
            "success": False,
            "message": f"Image not found: {image_path}"
        }))
        sys.exit(1)

    allowed_extensions = [".jpg", ".jpeg", ".png"]

    ext = os.path.splitext(image_path)[1].lower()

    if ext not in allowed_extensions:
        print(json.dumps({
            "success": False,
            "message": "Invalid image format. Use JPG, JPEG, or PNG."
        }))
        sys.exit(1)

    result = {
        "success": True,
        "imagePath": image_path
    }

    print(json.dumps(result))

except Exception as e:
    print(json.dumps({
        "success": False,
        "message": str(e)
    }))
    sys.exit(1)
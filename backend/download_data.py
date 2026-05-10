import os
import requests
from time import sleep

# Configuration
OUTPUT_DIR = r"..\dataset\images\raw"
DISEASES = [
    "Lumpy Skin Disease Cattle",
    "Foot and Mouth Disease Cattle",
    "Ringworm Cattle",
    "Healthy Cattle",
    "Cattle Skin Lumps",
    "Cattle Hoof Infection"
]
MAX_IMAGES = 50

# Monkeypatch for imghdr (removed in Python 3.13)
import sys
from types import ModuleType

try:
    import imghdr
except ImportError:
    imghdr = ModuleType("imghdr")
    def what(file, h=None):
        # Basic fallback: assume it is a valid image or return None
        return 'jpeg' # Optimistically assume it's a valid image
    imghdr.what = what
    sys.modules["imghdr"] = imghdr

def create_dirs():
    if not os.path.exists(OUTPUT_DIR):
        os.makedirs(OUTPUT_DIR)
    for disease in DISEASES:
        path = os.path.join(OUTPUT_DIR, disease.replace(" ", "_"))
        if not os.path.exists(path):
            os.makedirs(path)

def download_images():
    print("For this demo, we will use a simple placeholder downloader.")
    print("In a real scenario, you would use 'bing-image-downloader' or similar.")
    print("Please install it: pip install bing-image-downloader")
    
    try:
        from bing_image_downloader import downloader
        
        for query in DISEASES:
            print(f"Downloading images for: {query}")
            downloader.download(
                query, 
                limit=MAX_IMAGES, 
                output_dir=OUTPUT_DIR, 
                adult_filter_off=True, 
                force_replace=False, 
                timeout=60, 
                verbose=True
            )
            print("-" * 20)
            
    except ImportError as e:
        print(f"ERROR: bing-image-downloader not installed. Details: {e}")
        print("Run: pip install bing-image-downloader")
    except Exception as e:
        print(f"An unexpected error occurred: {e}")

if __name__ == "__main__":
    create_dirs()
    download_images()

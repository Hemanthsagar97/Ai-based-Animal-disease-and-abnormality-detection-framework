import os
import shutil
import glob
import random
from pathlib import Path

# Config
DATASET_ROOT = Path("e:/Abnormality Detection in Animals/dataset")
OUTPUT_DIR = DATASET_ROOT / "processed_cnn"
SPLIT_RATIO = 0.8  # 80% Train, 20% Val

# Define Source mappings
# Format: "Target Class Name": [List of source paths (glob patterns)]
SOURCES = {
    "Lumpy Skin Disease": [
        DATASET_ROOT / "Lumpy Skin/*.png",
        DATASET_ROOT / "Lumpy Skin/*.jpg" # Just in case
    ],
    "Foot Rot": [
        DATASET_ROOT / "lameness/train/images/*.jpg",
        DATASET_ROOT / "lameness/valid/images/*.jpg",
        # FMD is also foot-related, maybe include? Let's stick to lameness as primary "Foot" proxy for now
        # User said "Use Sheep Lameness or Cattle Foot... as primary cause"
    ],
    "Fungal Infection": [
        DATASET_ROOT / "Fungal_and_Ringworm/train/Fungal_infections/*.jpg",
        DATASET_ROOT / "Fungal_and_Ringworm/train/ringworm/*.jpg"
    ],
    "Healthy Control": [
        DATASET_ROOT / "Normal Skin/*.png",
        DATASET_ROOT / "Normal Skin/*.jpg",
        DATASET_ROOT / "Fungal_and_Ringworm/train/Healthy/*.jpg"
    ]
}

def prepare_data():
    if OUTPUT_DIR.exists():
        print(f"Removing existing {OUTPUT_DIR}...")
        shutil.rmtree(OUTPUT_DIR)
    
    OUTPUT_DIR.mkdir(parents=True)
    (OUTPUT_DIR / "train").mkdir()
    (OUTPUT_DIR / "val").mkdir()

    print("Starting data aggregation...")
    
    total_images = 0
    
    for class_name, patterns in SOURCES.items():
        print(f"Processing class: {class_name}")
        
        # Create class dirs
        (OUTPUT_DIR / "train" / class_name).mkdir(parents=True, exist_ok=True)
        (OUTPUT_DIR / "val" / class_name).mkdir(parents=True, exist_ok=True)
        
        # Collect all files
        all_files = []
        for pattern in patterns:
            # Use str(pattern) because glob expects string in older python versions, 
            # though pathlib handles it well usually. 
            # Note: glob.glob doesn't support recursive ** by default without recursive=True, 
            # but specific paths provided are flat.
            found = glob.glob(str(pattern))
            all_files.extend(found)
            
        # Shuffle and split
        random.shuffle(all_files)
        split_idx = int(len(all_files) * SPLIT_RATIO)
        train_files = all_files[:split_idx]
        val_files = all_files[split_idx:]
        
        print(f"  - Found {len(all_files)} images. Train: {len(train_files)}, Val: {len(val_files)}")
        
        # Copy files
        for f in train_files:
            try:
                shutil.copy(f, OUTPUT_DIR / "train" / class_name / Path(f).name)
            except Exception as e:
                print(f"Error copying {f}: {e}")
                
        for f in val_files:
            try:
                shutil.copy(f, OUTPUT_DIR / "val" / class_name / Path(f).name)
            except Exception as e:
                print(f"Error copying {f}: {e}")
                
        total_images += len(all_files)

    print(f"Data preparation complete. Total images: {total_images}")
    print(f"Saved to: {OUTPUT_DIR}")

if __name__ == "__main__":
    prepare_data()

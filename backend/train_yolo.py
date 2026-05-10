from ultralytics import YOLO
import os

# Configuration
DATASET_YAML = "dataset.yaml"
EPOCHS = 50
IMG_SIZE = 640
BATCH_SIZE = 16
MODEL_NAME = "yolov8n.pt"  # Load a pretrained model (nano version)

def create_yaml():
    """
    Creates the dataset.yaml file required by YOLOv8
    """
    yaml_content = f"""
path: ./dataset  # dataset root dir
train: images/train  # train images (relative to 'path') 
val: images/val  # val images (relative to 'path')
test:  # test images (optional)

# Classes
names:
  0: Lumpy Skin Disease
  1: Foot and Mouth Disease
  2: Ringworm
  3: Skin Lesion
"""
    with open(DATASET_YAML, "w") as f:
        f.write(yaml_content)
    print(f"Created {DATASET_YAML}")

def train_model():
    # Load model
    model = YOLO(MODEL_NAME)  # load a pretrained model (recommended for training)

    # Train the model
    results = model.train(
        data=DATASET_YAML, 
        epochs=EPOCHS, 
        imgsz=IMG_SIZE, 
        batch=BATCH_SIZE, 
        name="animal_disease_yolo"
    )
    
    # Evaluate
    metrics = model.val()
    print(f"mAP50: {metrics.box.map50}")
    print(f"mAP50-95: {metrics.box.map}")
    
    # Export
    success = model.export(format="onnx")
    print(f"Export success: {success}")

if __name__ == '__main__':
    # Ensure we are in the backend directory or correct relative path
    # Assuming this script is run from backend/
    
    # Check if dataset.yaml exists
    if not os.path.exists(DATASET_YAML):
        create_yaml()
        
    print("Starting YOLOv8 Training...")
    # train_model() # Uncomment to run training once data is ready
    print("Training setup complete. Annotate data first!")

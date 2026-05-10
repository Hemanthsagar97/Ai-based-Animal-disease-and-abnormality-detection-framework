import tensorflow as tf
import numpy as np
# Patch for NumPy 1.24+ compatibility with older TF
if not hasattr(np, 'object'):
    np.object = object

from tensorflow.keras.preprocessing.image import ImageDataGenerator
from tensorflow.keras.applications import ResNet50
from tensorflow.keras.layers import Dense, GlobalAveragePooling2D, Dropout, BatchNormalization
from tensorflow.keras.models import Model
from tensorflow.keras.optimizers import Adam
from tensorflow.keras.callbacks import ReduceLROnPlateau, EarlyStopping
import os
import json
import numpy as np
from sklearn.utils.class_weight import compute_class_weight

# Config
DATA_DIR = "e:/Abnormality Detection in Animals/dataset/processed_cnn"
MODEL_SAVE_PATH = "e:/Abnormality Detection in Animals/models/disease_classifier.h5"
CLASS_INDICES_PATH = "e:/Abnormality Detection in Animals/models/class_indices.json"
IMG_SIZE = (224, 224)
BATCH_SIZE = 16
EPOCHS_HEAD = 5
EPOCHS_FINE = 10

from tensorflow.keras.applications.resnet50 import preprocess_input

def train_model():
    # 1. Data Generators
    # Remove rescale=1./255, use ResNet50 specific preprocessing
    train_datagen = ImageDataGenerator(
        preprocessing_function=preprocess_input,
        rotation_range=30,
        width_shift_range=0.2,
        height_shift_range=0.2,
        shear_range=0.2,
        zoom_range=0.2,
        horizontal_flip=True,
        fill_mode='nearest'
    )

    val_datagen = ImageDataGenerator(preprocessing_function=preprocess_input)

    print(f"Loading data from {DATA_DIR}...")
    
    train_generator = train_datagen.flow_from_directory(
        os.path.join(DATA_DIR, 'train'),
        target_size=IMG_SIZE,
        batch_size=BATCH_SIZE,
        class_mode='categorical'
    )

    validation_generator = val_datagen.flow_from_directory(
        os.path.join(DATA_DIR, 'val'),
        target_size=IMG_SIZE,
        batch_size=BATCH_SIZE,
        class_mode='categorical'
    )

    # Calculate Class Weights (Crucial for Lumpy Skin which has few images)
    class_weights = compute_class_weight(
        class_weight='balanced',
        classes=np.unique(train_generator.classes),
        y=train_generator.classes
    )
    class_weight_dict = dict(enumerate(class_weights))
    print(f"Class Weights: {class_weight_dict}")

    # Save class indices
    os.makedirs(os.path.dirname(CLASS_INDICES_PATH), exist_ok=True)
    with open(CLASS_INDICES_PATH, 'w') as f:
        json.dump(train_generator.class_indices, f)

    # 2. Build Model (ResNet50)
    print("Building ResNet50 Model...")
    base_model = ResNet50(input_shape=IMG_SIZE + (3,), include_top=False, weights='imagenet')
    
    # Freeze base model first
    base_model.trainable = False

    x = base_model.output
    x = GlobalAveragePooling2D()(x)
    x = BatchNormalization()(x)
    x = Dense(256, activation='relu')(x)
    x = Dropout(0.4)(x)
    predictions = Dense(len(train_generator.class_indices), activation='softmax')(x)

    model = Model(inputs=base_model.input, outputs=predictions)

    # 3. Compile & Train Head
    print("Phase 1: Training Head...")
    model.compile(optimizer=Adam(learning_rate=0.001),
                  loss='categorical_crossentropy',
                  metrics=['accuracy'])

    history_head = model.fit(
        train_generator,
        epochs=EPOCHS_HEAD,
        validation_data=validation_generator,
        class_weight=class_weight_dict
    )

    # 4. Fine-Tuning
    print("Phase 2: Fine-Tuning...")
    base_model.trainable = True
    # Freeze bottom layers, train top layers
    # ResNet50 has 175 layers. Let's unfreeze the last 50.
    for layer in base_model.layers[:-50]:
        layer.trainable = False

    model.compile(optimizer=Adam(learning_rate=1e-5), # Low LR for fine-tuning
                  loss='categorical_crossentropy',
                  metrics=['accuracy'])

    callbacks = [
        ReduceLROnPlateau(monitor='val_loss', factor=0.2, patience=2, min_lr=1e-7, verbose=1),
        EarlyStopping(monitor='val_loss', patience=3, restore_best_weights=True, verbose=1)
    ]

    history_fine = model.fit(
        train_generator,
        epochs=EPOCHS_FINE,
        validation_data=validation_generator,
        class_weight=class_weight_dict,
        callbacks=callbacks
    )

    # 5. Save
    print(f"Saving model to {MODEL_SAVE_PATH}...")
    model.save(MODEL_SAVE_PATH)
    print("Training complete!")

if __name__ == "__main__":
    if not os.path.exists(DATA_DIR):
        print("Data directory not found! Run prepare_data.py first.")
    else:
        train_model()

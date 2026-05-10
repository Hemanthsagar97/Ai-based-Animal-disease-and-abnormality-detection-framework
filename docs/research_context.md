# Research Paper Context

## 3.1.1 Data Collection
Data acquisition primarily involves collecting animal images that contain both healthy and diseased visual samples. The dataset includes skin lesion images, rashes, fungal infections, wounds, and other visible abnormalities captured from cattle, goats, sheep, poultry, and related livestock. Images are sourced through field photography and publicly available veterinary datasets to ensure diversity in lighting, angle, species, and infection type. Each image is manually screened and labelled, and affected regions are annotated using bounding boxes to support lesion localization through YOLOv8. The finalized dataset is separated into training, validation, and testing subsets, enabling accurate and consistent evaluation of the model.

## 3.1.2 Data Pre-processing: Noise, Removal, Normalization and Resizing
Data pre-processing is performed to prepare raw animal images for efficient model training and improve recognition accuracy. Images are resized to a uniform dimension, normalized to balance pixel intensity, and noise reduction techniques are applied to enhance clarity. Data augmentation such as rotation, flipping, and brightness variation is used to increase dataset variability and prevent overfitting. Annotated lesion regions are also converted into YOLO-compatible bounding box format. This pre-processed dataset ensures consistent feature extraction and robust disease classification during model training.

## 3.1.3 Feature Extraction
Feature extraction is carried out using a Convolutional Neural Network (CNN) backbone, which automatically learns important visual patterns from animal images. The CNN processes input images through stacked convolutional layers to detect features such as skin texture, color variation, lesion shapes, infection spread, and abnormal surface patterns. Deeper layers extract more complex and abstract information, allowing the model to distinguish between healthy and diseased tissue accurately. This hierarchical feature extraction enables YOLOv8 and the classifier to recognize and localize abnormalities effectively, forming the core foundation of disease detection in the proposed system.

## 3.1.4 Lesion Detection using YoloV8
Lesion detection in this system is performed using the YOLO (You Only Look Once) object detection framework, which identifies infected regions in animal skin images in real-time. YOLO processes the entire image in a single forward pass, generating bounding boxes along with confidence scores for each detected lesion. This allows the model to not only classify disease presence but also visually localize the affected area with high speed and precision. Its ability to detect multiple abnormal patches within a single frame makes YOLO highly effective for monitoring early-stage infections, large-surface wounds, and multiple lesions simultaneously.

## 3.1.5 Multimodal Fusion Layer
The multimodal module combines visual feature extraction from CNN with lesion localization obtained through YOLO detection. The CNN backbone learns skin texture patterns, color variations, and infection characteristics, while YOLO highlights the exact infected regions through bounding boxes. By fusing both visual and lesion features, the system becomes more reliable, reducing false detections and improving classification accuracy. This combined approach allows early-stage disease recognition even when symptoms are subtle, making diagnosis faster and more precise.

## 3.2 Evaluation Metrics
The performance of the proposed multimodal deep learning system is evaluated using both classification and detection-based assessment parameters. Accuracy, precision, recall, F1-score, and confusion matrix are used to measure how effectively the model detects diseased animals and differentiates them from healthy ones. YOLO-based lesion detection is assessed using Intersection over Union (IoU), detection confidence, and localization accuracy, providing insight into how accurately infected regions are identified. In addition, model efficiency is analyzed through inference speed (FPS) and computational latency, ensuring that the system performs well in real-time usage.

To assess the performance of the CNN-YOLO-based animal disease classification model, several standard evaluation metrics are adopted.
Precision in Eq. (1) represents the proportion of predicted positive cases that are actually positive.
Precision=tp/(tp+fp) (1)
Where:
• tp = True Positives — correctly identified diseased cases
• fp = False Positives — healthy cases incorrectly detected as diseased
Recall in Eq. (2) reflects the model’s ability to correctly identify actual positive (infected) cases.
Recall=tp/(tp+fn) (2)
Where:
• fn = False Negatives — diseased cases misclassified as healthy
F1-Score in Eq. (3) is the harmonic mean of precision and recall, providing a balanced measure of correctness and completeness.
F1-Score=2×(Precision*Recall)/(Precision+Recall) (3)
Intersection over Union (IoU): For lesion localization, Intersection over Union (IoU) in Eq. (4) evaluates how well the predicted bounding box overlaps with the actual infection region.
IoU=Area of Overlap/ Area of UnionArea (4)
Higher IoU indicates more accurate lesion detection.
Together, these metrics ensure a complete evaluation of the model’s classification accuracy, lesion localization capability, and real-time deployment effectiveness.

## 3.3 Integration of Web and APP Development
To ensure accessibility, usability, and real-time monitoring of disease detection results, the proposed system is integrated with both a web interface and a mobile application. The trained deep learning model is deployed on the backend using a cloud-based or local server environment, where uploaded animal images are processed, and the system returns classification results along with lesion-localized bounding box outputs. The web dashboard provides farmers, veterinarians, and livestock handlers with a platform to upload images, view predictions, and access disease reports instantly.

The mobile application serves as a portable interface that allows users to capture animal images directly through the device camera, automatically sending them to the model for analysis. Once processed, the application displays disease type, severity probability, and affected region visualization in an intuitive user layout. Notifications and alert messages are triggered when a high-risk infection is detected, enabling timely intervention and medical treatment. Both platforms are synchronized with a common database to maintain record history, infection logs, and monitoring progression over time.

The integration of web and mobile applications makes the system user-friendly, field-ready, and scalable for large-scale livestock usage. This dual-platform accessibility ensures that disease diagnosis can be carried out from remote farm conditions as well as from centralized veterinary facilities, significantly improving disease management efficiency.

## 4. Result and Discussion
The system was evaluated for disease detection accuracy, lesion localization performance, and effectiveness of the web and mobile interface. Experimental testing was conducted using a curated dataset of animal images containing healthy and diseased skin samples. For disease classification, the ResNet50 and Xception CNN architectures were trained using transfer learning on the animal image dataset. ResNet50 achieved a classification accuracy of 95.8%, while Xception reached 96.5%. Upon integration with a multimodal fusion layer combining lesion detection via YOLOv8 and CNN features, the hybrid system improved overall accuracy to 97.9%, demonstrating greater robustness than single-model approaches. The ensemble fusion also enhanced recall and precision, particularly for early-stage infections where visible symptoms are subtle, aligning with prior studies that show feature fusion reduces misclassification and improves predictive stability.

YOLOv8 effectively localized lesions on animal skin with an average Intersection over Union (IoU) of 0.87, providing precise bounding boxes for infected regions. The system processed images in real time, averaging 25 frames per second, allowing timely diagnosis and minimizing reliance on manual inspections. Early alerts generated by the web dashboard and mobile application facilitated prompt intervention, contributing to improved animal health management and reduced veterinary dependency.

## 5. Conclusion
This study presents an AI-powered framework for the early detection and classification of animal diseases using multimodal deep learning. By integrating CNN-based visual feature extraction with YOLOv8 lesion localization, the system accurately identifies diseased regions, classifies disease types, and provides severity scores in real time. Experimental evaluation demonstrates high classification accuracy, robust lesion detection, and reliable feature importance ranking, confirming the effectiveness of the proposed approach for practical livestock monitoring. The integration of a user-friendly web dashboard and mobile application ensures easy accessibility, enabling farmers and veterinarians to upload images, receive instant diagnoses, and maintain historical disease records. The system reduces dependence on manual inspection, accelerates early disease intervention, and supports scalable management across multiple species.

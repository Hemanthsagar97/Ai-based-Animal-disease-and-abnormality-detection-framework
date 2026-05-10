class MultimodalFusion:
    def __init__(self, alpha=0.6):
        """
        Initialize the Fusion module.
        args:
            alpha (float): Weighting factor for CNN probability (default 0.6 from paper).
                           Formula: S_final = alpha * P_cnn + (1 - alpha) * P_yolo
        """
        self.alpha = alpha

    def fuse(self, cnn_prob: float, yolo_conf: float) -> float:
        """
        Fuses the classification probability and localization confidence.
        
        args:
            cnn_prob (float): Probability from CNN classifier (0.0 to 1.0)
            yolo_conf (float): Confidence score from YOLOv8 detector (0.0 to 1.0)
            
        returns:
            float: The final fused confidence score.
        """
        # Equation 5 from the paper
        return (self.alpha * cnn_prob) + ((1 - self.alpha) * yolo_conf)

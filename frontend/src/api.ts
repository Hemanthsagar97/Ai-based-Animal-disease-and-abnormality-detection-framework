const API_URL = import.meta.env.VITE_API_URL || "https://karishma18-animal-disease-backend.hf.space";

export interface DiseaseDetails {
  description: string;
  symptoms: string[];
  prevention: string;
  treatment: string;
}

export interface Prediction {
  class: string;
  confidence: number;
  bbox: number[]; // [x1, y1, x2, y2]
  details?: DiseaseDetails;
}

export interface AnalysisResult {
  status: string;
  predictions: Prediction[];
  model_metrics?: {
    accuracy: string;
    iou: number;
    architecture: string;
  };
  image_size: {
    width: number;
    height: number;
  };
}

export async function analyzeImage(file: File): Promise<AnalysisResult> {
  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch(`${API_URL}/analyze`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    throw new Error("Analysis failed");
  }

  return response.json();
}

export async function fetchHistory(): Promise<any[]> {
  const response = await fetch(`${API_URL}/history`);
  if (!response.ok) {
    throw new Error("Failed to fetch history");
  }
  const data = await response.json();
  return data.history;
}

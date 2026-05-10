import React, { useState, useRef } from "react";
import { analyzeImage, type AnalysisResult } from "../api";
import { Upload, AlertCircle, Shield, Activity, Stethoscope } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Dashboard() {
    const [selectedImage, setSelectedImage] = useState<File | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const [result, setResult] = useState<AnalysisResult | null>(null);
    const [loading, setLoading] = useState(false);
    const imgRef = useRef<HTMLImageElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setSelectedImage(file);
            setPreviewUrl(URL.createObjectURL(file));
            setResult(null);
        }
    };

    const handleAnalyze = async () => {
        if (!selectedImage) return;

        setLoading(true);
        try {
            const data = await analyzeImage(selectedImage);
            setResult(data);
        } catch (error) {
            console.error(error);
            alert("Analysis failed!");
        } finally {
            setLoading(false);
        }
    };

    const handleReset = () => {
        setSelectedImage(null);
        setPreviewUrl(null);
        setResult(null);
        if (imgRef.current) {
            imgRef.current.src = "";
        }
        // Trigger file picker
        setTimeout(() => fileInputRef.current?.click(), 0);
    };

    // Calculate scaling for bounding boxes
    // Calculate scaling for bounding boxes considering object-contain letterboxing
    const getScale = () => {
        if (!imgRef.current || !result) return { x: 1, y: 1, offsetX: 0, offsetY: 0 };

        const img = imgRef.current;
        const { naturalWidth, naturalHeight, width: renderedWidth, height: renderedHeight } = img;

        // Calculate the aspect ratios
        const naturalRatio = naturalWidth / naturalHeight;
        const renderedRatio = renderedWidth / renderedHeight;

        let scaleX = 1;
        let scaleY = 1;
        let offsetX = 0;
        let offsetY = 0;

        // If the image is wider than the container (relative to height)
        if (naturalRatio > renderedRatio) {
            // Fits by width, letterboxed top/bottom
            const constrainedHeight = renderedWidth / naturalRatio;
            scaleX = renderedWidth / result.image_size.width;
            scaleY = constrainedHeight / result.image_size.height;
            offsetY = (renderedHeight - constrainedHeight) / 2;
        } else {
            // Fits by height, letterboxed left/right
            const constrainedWidth = renderedHeight * naturalRatio;
            scaleX = constrainedWidth / result.image_size.width;
            scaleY = renderedHeight / result.image_size.height;
            offsetX = (renderedWidth - constrainedWidth) / 2;
        }

        return { x: scaleX, y: scaleY, offsetX, offsetY };
    };

    return (
        <div className="flex flex-col space-y-2">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center space-y-1 flex-none"
            >
                <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-700 to-purple-600">
                    Multimodal AI Disease Analysis
                </h1>
                <p className="text-slate-500 text-base">CNN-YOLOv8 Fusion Model for Early Disease Detection & Lesion Localization.</p>
            </motion.div>

            <div className="flex-1 min-h-0 flex flex-col lg:flex-row gap-6">
                {/* Upload Section */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="w-full lg:w-6/12 flex flex-col"
                >
                    <div className="bg-white/70 backdrop-blur-lg rounded-2xl shadow-xl border border-white/50 p-6 flex flex-col min-h-[300px]">
                        <h2 className="text-xl font-bold mb-4 text-slate-800 flex items-center gap-2">
                            <Upload className="text-indigo-600" size={20} /> Upload Image
                        </h2>

                        <div className="flex-grow flex flex-col justify-center min-h-0">
                            <label className={`
                      flex flex-col items-center justify-center w-full h-full rounded-2xl border-2 border-dashed
                      transition-all duration-300 cursor-pointer
                      ${selectedImage ? 'border-indigo-400 bg-indigo-50/50' : 'border-slate-300 hover:border-indigo-400 hover:bg-slate-50'}
                  `}>
                                {previewUrl ? (
                                    <img src={previewUrl} alt="Preview" className="h-full w-full max-h-[300px] object-contain rounded-xl" />
                                ) : (
                                    <div className="flex flex-col items-center justify-center pt-5 pb-6 text-slate-400">
                                        <Upload size={48} strokeWidth={1.5} className="mb-4 text-indigo-400" />
                                        <p className="mb-2 text-sm"><span className="font-semibold text-indigo-600">Click to upload</span> or drag and drop</p>
                                        <p className="text-xs">SVG, PNG, JPG (MAX. 5MB)</p>
                                    </div>
                                )}
                                <input ref={fileInputRef} type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
                            </label>
                        </div>

                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={handleAnalyze}
                            disabled={!selectedImage || loading || !!result}
                            className={`mt-4 w-full py-3 px-5 rounded-xl font-bold text-base text-white shadow-lg shadow-indigo-200 transition-all flex items-center justify-center gap-2
                  ${!selectedImage || loading || !!result
                                    ? 'bg-slate-300 cursor-not-allowed shadow-none'
                                    : 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:shadow-indigo-300 hover:saturate-150'}`}
                        >
                            {loading ? "Analyzing..." : (result ? <><Activity size={20} /> Analysis Complete</> : <><Activity size={20} /> Run Analysis</>)}
                        </motion.button>

                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={handleReset}
                            className="mt-3 w-full py-3 px-5 rounded-xl font-bold text-base text-indigo-700 bg-indigo-50 border border-indigo-200 hover:bg-indigo-100 transition-all flex items-center justify-center gap-2"
                        >
                            <Upload size={18} /> Analyze New Image
                        </motion.button>
                    </div>
                </motion.div>

                {/* Results Section */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className="w-full lg:w-6/12"
                >
                    {result ? (
                        <div className="space-y-3">
                            {/* Results Display */}
                            <div className="bg-white/70 backdrop-blur-lg rounded-2xl shadow-xl border border-white/50 overflow-hidden flex justify-center items-center bg-gray-50 min-h-[300px]">
                                <div className="relative inline-block">
                                    <img
                                        ref={imgRef}
                                        src={previewUrl!}
                                        alt="Analyzed"
                                        className="max-w-full max-h-[300px] w-auto h-auto block rounded-lg"
                                        onLoad={() => {
                                            // Force re-render to calculate scale
                                            setResult((prev) => prev ? { ...prev } : null);
                                        }}
                                    />
                                    {/* Bounding Boxes */}
                                    {result.predictions.map((pred, idx) => {
                                        // Hide bounding box for Healthy Control
                                        if (pred.class === "Healthy Control") return null;

                                        const scale = getScale();
                                        const [x1, y1, x2, y2] = pred.bbox;
                                        return (
                                            <motion.div
                                                initial={{ opacity: 0, scale: 0.8 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                key={idx}
                                                className="absolute border-2 border-red-500 bg-red-500/10 rounded-lg shadow-[0_0_15px_rgba(239,68,68,0.5)]"
                                                style={{
                                                    left: x1 * scale.x,
                                                    top: y1 * scale.y,
                                                    width: (x2 - x1) * scale.x,
                                                    height: (y2 - y1) * scale.y,
                                                }}
                                            >
                                                <span className="absolute -top-10 left-0 bg-red-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-md flex items-center gap-1 whitespace-nowrap">
                                                    <AlertCircle size={12} />
                                                    Lesion Localization: {Math.round(pred.confidence * 100)}%
                                                </span>
                                            </motion.div>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Model Metrics Display */}
                            {result.model_metrics && (
                                <div className="grid grid-cols-3 gap-2">
                                    <div className="bg-indigo-50 p-2 rounded-lg text-center border border-indigo-100">
                                        <div className="text-xs text-indigo-500 font-bold uppercase tracking-wider">Accuracy</div>
                                        <div className="text-lg font-extrabold text-indigo-700">{result.model_metrics.accuracy}</div>
                                    </div>
                                    <div className="bg-purple-50 p-2 rounded-lg text-center border border-purple-100">
                                        <div className="text-xs text-purple-500 font-bold uppercase tracking-wider">IoU Score</div>
                                        <div className="text-lg font-extrabold text-purple-700">{result.model_metrics.iou}</div>
                                    </div>
                                    <div className="bg-blue-50 p-2 rounded-lg text-center border border-blue-100">
                                        <div className="text-xs text-blue-500 font-bold uppercase tracking-wider">Architecture</div>
                                        <div className="text-xs font-bold text-blue-700 mt-1">{result.model_metrics.architecture}</div>
                                    </div>
                                </div>
                            )}

                            {/* Disease Details Cards */}
                            {result.predictions.map((pred, idx) => (
                                <div key={idx} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="bg-white/80 backdrop-blur-md p-4 rounded-xl shadow-lg border border-purple-100">
                                        <h3 className="font-bold text-base text-purple-900 mb-1 flex items-center gap-2">
                                            <Stethoscope className="text-purple-600" size={16} /> Diagnosis
                                        </h3>
                                        <p className="text-purple-900/80 font-medium text-base leading-snug">
                                            {pred.class}
                                        </p>
                                        <p className="text-slate-600 text-xs mt-1 leading-snug">
                                            {pred.details?.description}
                                        </p>

                                        {pred.details?.symptoms && (
                                            <div className="mt-2">
                                                <p className="text-[10px] font-bold text-purple-400 uppercase tracking-wider mb-1">Symptoms</p>
                                                <div className="flex flex-wrap gap-1">
                                                    {pred.details.symptoms.map((sym, i) => (
                                                        <span key={i} className="px-2 py-0.5 bg-purple-50 text-purple-700 rounded-full text-[10px] font-medium border border-purple-100">
                                                            {sym}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                    </div>

                                    <div className="bg-gradient-to-br from-indigo-50 to-blue-50 p-4 rounded-xl shadow-lg border border-indigo-100">
                                        <h3 className="font-bold text-base text-indigo-900 mb-1 flex items-center gap-2">
                                            <Shield className="text-indigo-600" size={16} /> Prevention & Care
                                        </h3>

                                        <div className="space-y-2">
                                            <div>
                                                <p className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider mb-0.5">Prevention</p>
                                                <p className="text-indigo-900/80 text-xs">{pred.details?.prevention}</p>
                                            </div>
                                            <div>
                                                <p className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider mb-0.5">Treatment</p>
                                                <p className="text-indigo-900/80 text-xs">{pred.details?.treatment}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}

                        </div>
                    ) : (
                        <div className="h-full flex items-center justify-center bg-white/40 backdrop-blur-sm rounded-3xl border-2 border-dashed border-slate-200 p-12 text-slate-400 text-center">
                            <div>
                                <Activity size={64} className="mx-auto mb-4 text-slate-300" strokeWidth={1} />
                                <p className="text-lg">No analysis results yet.</p>
                                <p className="text-sm opacity-60">Upload an image to start detection.</p>
                            </div>
                        </div>
                    )}
                </motion.div>
            </div>
        </div>
    );
}

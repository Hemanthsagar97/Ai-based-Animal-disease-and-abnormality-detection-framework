import { useEffect, useState } from "react";
import { fetchHistory } from "../api";
import { Clock, AlertTriangle, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function History() {
    const [history, setHistory] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadHistory();
    }, []);

    const loadHistory = async () => {
        try {
            const data = await fetchHistory();
            setHistory(data);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
        >
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
                    <Clock className="text-indigo-600" /> Recent Scans
                </h1>
                <button
                    onClick={loadHistory}
                    className="text-sm text-indigo-600 font-medium hover:underline"
                >
                    Refresh List
                </button>
            </div>

            <div className="bg-white/70 backdrop-blur-md rounded-3xl shadow-xl border border-white/50 overflow-hidden">
                {loading ? (
                    <div className="p-12 text-center text-slate-400">Loading history...</div>
                ) : history.length === 0 ? (
                    <div className="p-12 text-center text-slate-400">No history records found.</div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="min-w-full">
                            <thead className="bg-indigo-50/50">
                                <tr>
                                    <th className="px-8 py-5 text-left text-xs font-bold text-indigo-400 uppercase tracking-wider">Date & Time</th>
                                    <th className="px-8 py-5 text-left text-xs font-bold text-indigo-400 uppercase tracking-wider">Diagnosis</th>
                                    <th className="px-8 py-5 text-left text-xs font-bold text-indigo-400 uppercase tracking-wider">Confidence</th>
                                    <th className="px-8 py-5 text-left text-xs font-bold text-indigo-400 uppercase tracking-wider">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-indigo-50">
                                {history.map((item) => (
                                    <motion.tr
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        key={item.id}
                                        className="hover:bg-indigo-50/30 transition-colors"
                                    >
                                        <td className="px-8 py-4 whitespace-nowrap text-sm font-medium text-slate-700">{item.date}</td>
                                        <td className="px-8 py-4 whitespace-nowrap">
                                            <span className="text-base font-semibold text-slate-800">{item.disease}</span>
                                        </td>
                                        <td className="px-8 py-4 whitespace-nowrap text-sm text-slate-500">
                                            <div className="flex items-center gap-2">
                                                <div className="w-16 h-2 bg-slate-100 rounded-full overflow-hidden">
                                                    <div
                                                        className="h-full bg-indigo-500 rounded-full"
                                                        style={{ width: `${item.confidence * 100}%` }}
                                                    />
                                                </div>
                                                {Math.round(item.confidence * 100)}%
                                            </div>
                                        </td>
                                        <td className="px-8 py-4 whitespace-nowrap">
                                            <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full items-center gap-1 ${item.disease === 'Healthy Control'
                                                ? 'bg-green-100 text-green-700 border border-green-200'
                                                : 'bg-red-100 text-red-700 border border-red-200'
                                                }`}>
                                                {item.disease === 'Healthy Control' ? <CheckCircle size={12} /> : <AlertTriangle size={12} />}
                                                {item.disease === 'Healthy Control' ? 'Healthy' : 'Infected'}
                                            </span>
                                        </td>
                                    </motion.tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </motion.div>
    );
}

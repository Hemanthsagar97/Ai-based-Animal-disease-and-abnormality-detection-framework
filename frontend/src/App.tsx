import { useState } from 'react';
import Dashboard from './pages/Dashboard';
import History from './pages/History';
import { LayoutDashboard, History as HistoryIcon, Activity } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [currentPage, setCurrentPage] = useState<'dashboard' | 'history'>('dashboard');

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-700 overflow-hidden">
      {/* Modern Floating Navbar */}
      <nav className="flex-none z-50 px-4 py-2 max-w-7xl mx-auto w-full">
        <div className="bg-white/80 backdrop-blur-md rounded-xl shadow-lg border border-white/20 px-4 py-2 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg text-white shadow-md">
              <Activity size={24} />
            </div>
            <span className="font-bold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-700 to-purple-700">
              VetAI Detect
            </span>
          </div>

          <div className="flex space-x-2">
            <button
              onClick={() => setCurrentPage('dashboard')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300
                ${currentPage === 'dashboard'
                  ? 'bg-indigo-100 text-indigo-700 shadow-sm'
                  : 'text-slate-500 hover:bg-slate-100 hover:text-slate-700'}`}
            >
              <LayoutDashboard size={18} />
              Dashboard
            </button>
            <button
              onClick={() => setCurrentPage('history')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300
                ${currentPage === 'history'
                  ? 'bg-indigo-100 text-indigo-700 shadow-sm'
                  : 'text-slate-500 hover:bg-slate-100 hover:text-slate-700'}`}
            >
              <HistoryIcon size={18} />
              History
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content with Transitions */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 py-2 overflow-y-auto custom-scrollbar">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {currentPage === 'dashboard' ? <Dashboard /> : <History />}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}

export default App;

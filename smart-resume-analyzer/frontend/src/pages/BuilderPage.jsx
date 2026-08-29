import React, { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Save, Download, Sparkles, Layout, Edit3, Settings, Eye, Printer, User, Share2, CheckCircle2 } from 'lucide-react';
import ResumeBuilder from '../components/ResumeBuilder';
import { useAuth } from '../contexts/AuthContext';
import logo from '../assets/logo.png';

const BuilderPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [saveStatus, setSaveStatus] = useState('idle');
  const builderRef = useRef();

  // Get initial data from location state or fallback
  const initialParsedResume = location.state?.parsedResume || null;
  const initialExtractedText = location.state?.extractedText || '';

  return (
    <div className="min-h-screen bg-[#030712] text-white flex flex-col">
      {/* Top Navigation Bar */}
      <nav className="h-16 border-b border-white/10 glass-strong backdrop-blur-xl flex items-center justify-between px-6 z-50">
        <div className="flex items-center gap-4">
          <motion.button 
            onClick={() => navigate('/dashboard')}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="p-2 rounded-xl hover:bg-white/5 text-gray-400 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </motion.button>
          
          <div className="h-8 w-px bg-white/10"></div>
          
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-cyan-500/10 flex items-center justify-center p-1.5 border border-cyan-500/20">
              <img src={logo} alt="Logo" className="w-full h-full object-contain" />
            </div>
            <h1 className="text-sm font-black tracking-widest uppercase hidden sm:block">
              Resume<span className="text-cyan-400">Builder</span>
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => builderRef.current?.openAI()}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 mr-4 hidden md:flex hover:bg-cyan-500/20 transition-all"
          >
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span className="text-[10px] font-bold text-cyan-400 uppercase tracking-widest">AI Assisted</span>
          </motion.button>
          
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => builderRef.current?.share()}
            className={`px-4 py-2 rounded-xl border text-sm font-bold transition-all flex items-center gap-2 ${saveStatus === 'shared' ? 'bg-green-500 border-green-500 text-white' : 'bg-white/5 border-white/10 text-gray-300 hover:bg-white/10'}`}
          >
            {saveStatus === 'shared' ? <CheckCircle2 className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
            <span className="hidden sm:inline">{saveStatus === 'shared' ? 'Copied' : 'Share'}</span>
          </motion.button>
          
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => builderRef.current?.save()}
            disabled={saveStatus === 'saving'}
            className={`px-6 py-2 rounded-xl text-white text-sm font-bold shadow-lg flex items-center gap-2 transition-all ${saveStatus === 'saved' ? 'bg-green-600 shadow-green-500/20' : 'bg-gradient-to-r from-cyan-500 to-blue-600 shadow-cyan-500/20'}`}
          >
            {saveStatus === 'saving' ? (
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
            ) : saveStatus === 'saved' ? (
              <CheckCircle2 className="w-4 h-4" />
            ) : (
              <Save className="w-4 h-4" />
            )}
            <span>{saveStatus === 'saved' ? 'Saved' : 'Save'}</span>
          </motion.button>
        </div>
      </nav>

      {/* Main Builder Area */}
      <main className="flex-1 overflow-hidden">
        <ResumeBuilder 
          ref={builderRef}
          onStatusChange={setSaveStatus}
          parsedResume={initialParsedResume} 
          extractedText={initialExtractedText} 
          isFullScreen={true}
        />
      </main>
    </div>
  );
};

export default BuilderPage;

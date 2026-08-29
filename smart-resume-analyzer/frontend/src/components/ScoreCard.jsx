import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Award } from 'lucide-react';

const ScoreCard = ({ score = 0, label = 'Awaiting Resume', breakdown = {
  keywordMatch: 0,
  clarityImpact: 0,
  formatting: 0,
  atsCompatibility: 0,
} }) => {
  const [animatedScore, setAnimatedScore] = useState(0);
  const circumference = 2 * Math.PI * 120;
  const strokeDashoffset = circumference - (animatedScore / 100) * circumference;

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedScore(score);
    }, 500);
    return () => clearTimeout(timer);
  }, [score]);

  const getScoreColor = (value) => {
    if (value >= 90) return '#00ff88';
    if (value >= 75) return '#00d4ff';
    if (value >= 60) return '#fbbf24';
    return '#ff0080';
  };

  const scoreColor = getScoreColor(animatedScore);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="glass-strong rounded-2xl p-8 border border-white/10 relative overflow-hidden group"
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 blur-3xl rounded-full -mr-16 -mt-16 group-hover:bg-cyan-500/10 transition-colors"></div>
      
      <div className="flex items-center justify-between mb-8 relative z-10">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400 border border-cyan-500/20">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-xl font-black text-white tracking-tight">Audit Score</h3>
            <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Global Ranking Matrix</p>
          </div>
        </div>
        <motion.div
          className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-green-500/10 text-green-400 text-[10px] font-black border border-green-500/20"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <TrendingUp className="w-3.5 h-3.5" />
          <span>TOP 5%</span>
        </motion.div>
      </div>

      <div className="flex flex-col items-center mb-10 relative z-10">
        <div className="relative group/score">
          <svg className="w-64 h-64 transform -rotate-90">
            <defs>
              <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor={scoreColor} />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0.5" />
              </linearGradient>
            </defs>
            {/* Background circle */}
            <circle
              cx="128"
              cy="128"
              r="115"
              fill="none"
              stroke="rgba(255,255,255,0.03)"
              strokeWidth="16"
            />
            {/* Progress circle */}
            <motion.circle
              cx="128"
              cy="128"
              r="115"
              fill="none"
              stroke="url(#scoreGradient)"
              strokeWidth="16"
              strokeLinecap="round"
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset }}
              transition={{ duration: 2, ease: "circOut" }}
              style={{
                filter: `drop-shadow(0 0 15px ${scoreColor}40)`,
              }}
            />
          </svg>

          {/* Center content */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div className="flex items-baseline gap-1">
              <motion.span
                className="text-7xl font-black text-white tracking-tighter"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5, duration: 0.8, type: "spring" }}
              >
                {animatedScore}
              </motion.span>
              <span className="text-xl font-black text-gray-600">/100</span>
            </div>
            <motion.div
              className="mt-4 px-4 py-2 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-xl"
              style={{
                backgroundColor: `${scoreColor}20`,
                color: scoreColor,
                border: `1px solid ${scoreColor}30`,
              }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
            >
              {label}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Breakdown */}
      <div className="grid grid-cols-2 gap-4 relative z-10">
        {[
          { label: 'Keywords', value: breakdown.keywordMatch, color: '#00ff88', icon: 'KW' },
          { label: 'Impact', value: breakdown.clarityImpact, color: '#00d4ff', icon: 'IM' },
          { label: 'Format', value: breakdown.formatting, color: '#fbbf24', icon: 'FR' },
          { label: 'ATS Opt.', value: breakdown.atsCompatibility, color: '#a855f7', icon: 'AT' },
        ].map((item, index) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 + index * 0.1 }}
            className="p-3 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors"
          >
            <div className="flex justify-between items-center mb-2">
              <span className="text-[9px] font-black text-gray-500 uppercase tracking-widest">{item.label}</span>
              <span className="text-xs font-black text-white">{item.value}%</span>
            </div>
            <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{
                  backgroundColor: item.color,
                  boxShadow: `0 0 10px ${item.color}40`,
                }}
                initial={{ width: 0 }}
                animate={{ width: `${item.value}%` }}
                transition={{ delay: 1.2 + index * 0.1, duration: 1 }}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default ScoreCard;

import React from 'react';
import { motion } from 'framer-motion';
import {
  Sparkles,
  ChevronRight,
  ArrowRight
} from 'lucide-react';

const AISuggestions = ({ suggestions = [] }) => {
  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'bg-neon-pink/20 text-neon-pink border-neon-pink/30';
      case 'medium':
        return 'bg-yellow-500/20 text-yellow-400 border-yellow-400/30';
      default:
        return 'bg-neon-blue/20 text-neon-blue border-neon-blue/30';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="glass-strong rounded-2xl p-8 border border-white/10 relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 blur-3xl rounded-full -mr-16 -mt-16"></div>
      
      <div className="flex items-center justify-between mb-8 relative z-10">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400 border border-purple-500/20">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-xl font-black text-white tracking-tight">AI Insights</h3>
            <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Neural Directives</p>
          </div>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/5 border border-white/5">
          <span className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-pulse"></span>
          <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{suggestions.length} Vectors</span>
        </div>
      </div>

      <div className="space-y-4 relative z-10">
        {suggestions.length > 0 ? (
          suggestions.map((suggestion, index) => {
            const isString = typeof suggestion === 'string';
            const title = isString ? suggestion : suggestion.title || 'Suggestion';
            const description = isString ? suggestion : suggestion.description || suggestion.title || 'Review this recommendation.';
            const priority = isString ? 'standard' : suggestion.priority || 'standard';

            return (
              <motion.div
                key={`${title}-${index}`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className="group p-5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-purple-500/30 transition-all relative overflow-hidden"
              >
                <div className="flex items-start space-x-5">
                  <div className={`
                    flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center border
                    ${getPriorityColor(priority)}
                  `}>
                    <Sparkles className="w-6 h-6" />
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-black text-white group-hover:text-purple-400 transition-colors uppercase tracking-tight text-sm">
                        {title}
                      </h4>
                      <span className={`
                        px-2 py-0.5 rounded-lg text-[9px] font-black uppercase tracking-widest border
                        ${getPriorityColor(priority)}
                      `}>
                        {priority}
                      </span>
                    </div>

                    <p className="text-sm text-gray-400 mb-4 leading-relaxed font-medium">
                      {description}
                    </p>

                    <motion.button
                      className="flex items-center space-x-2 text-[10px] font-black text-purple-400 uppercase tracking-widest group-hover:gap-3 transition-all"
                      whileHover={{ x: 5 }}
                    >
                      <span>Analyze Vector</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            );
          })
        ) : (
          <div className="rounded-2xl border border-dashed border-white/10 bg-white/5 p-10 text-center">
            <p className="text-[10px] font-black text-gray-600 uppercase tracking-[0.2em]">Signal analysis required</p>
          </div>
        )}
      </div>

      <motion.button
        className="w-full mt-8 py-4 rounded-2xl bg-white/5 border border-white/10 text-white text-[10px] font-black uppercase tracking-[0.2em] flex items-center justify-center space-x-3 hover:bg-white/10 transition-all"
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
      >
        <span>Access All Insights</span>
        <ChevronRight className="w-4 h-4" />
      </motion.button>
    </motion.div>
  );
};

export default AISuggestions;

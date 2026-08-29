import React from 'react';
import { motion } from 'framer-motion';
import { Check, X, Lightbulb, Sparkles } from 'lucide-react';

const SkillTags = ({
  skillsFound = [],
  missingSkills = [],
  proTip = 'Upload your resume to get personalized skill gap recommendations.'
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="glass-strong rounded-2xl p-8 border border-white/10 relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 blur-3xl rounded-full -mr-16 -mt-16"></div>
      
      <div className="flex items-center justify-between mb-8 relative z-10">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400 border border-purple-500/20">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-xl font-black text-white tracking-tight">Competency Matrix</h3>
            <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Skill Vector Analysis</p>
          </div>
        </div>
      </div>

      <div className="space-y-8 relative z-10">
        {/* Skills Found */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]"></div>
              <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Identified Strengths</span>
            </div>
            <span className="text-[10px] font-black text-green-400 bg-green-400/10 px-2 py-0.5 rounded-lg border border-green-400/20">{skillsFound.length} Detected</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {skillsFound.length > 0 ? (
              skillsFound.map((skill, index) => (
                <motion.span
                  key={skill}
                  className="px-4 py-2 rounded-xl bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-bold flex items-center gap-2 hover:bg-green-500/20 transition-colors cursor-default"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 + index * 0.05 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <Check className="w-3 h-3" />
                  {skill}
                </motion.span>
              ))
            ) : (
              <div className="w-full p-4 rounded-xl bg-white/5 border border-dashed border-white/10 text-center">
                <span className="text-xs text-gray-500 font-bold uppercase tracking-widest">Awaiting signal extraction...</span>
              </div>
            )}
          </div>
        </div>

        {/* Missing Skills */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 rounded-full bg-pink-500 shadow-[0_0_8px_rgba(236,72,153,0.6)]"></div>
              <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Strategic Gaps</span>
            </div>
            <span className="text-[10px] font-black text-pink-400 bg-pink-400/10 px-2 py-0.5 rounded-lg border border-pink-400/20">{missingSkills.length} Required</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {missingSkills.length > 0 ? (
              missingSkills.map((skill, index) => (
                <motion.span
                  key={skill}
                  className="px-4 py-2 rounded-xl bg-pink-500/10 border border-pink-500/20 text-pink-400 text-xs font-bold flex items-center gap-2 hover:bg-pink-500/20 transition-colors cursor-default"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4 + index * 0.05 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <X className="w-3 h-3" />
                  {skill}
                </motion.span>
              ))
            ) : (
              <div className="w-full p-4 rounded-xl bg-white/5 border border-dashed border-white/10 text-center">
                <span className="text-xs text-gray-500 font-bold uppercase tracking-widest">Matrix fully optimized</span>
              </div>
            )}
          </div>
        </div>

        {/* Pro Tip */}
        <motion.div
          className="relative group/tip"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-blue-500/10 rounded-2xl blur-xl group-hover:from-purple-500/20 group-hover:to-blue-500/20 transition-all"></div>
          <div className="relative p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-purple-500/30 transition-colors">
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center border border-purple-500/20 text-purple-400">
                <Lightbulb className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] font-black text-purple-400 uppercase tracking-[0.2em] mb-1">Expert Strategy</p>
                <p className="text-sm text-gray-400 leading-relaxed font-medium">{proTip}</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default SkillTags;

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MessageSquare, Lightbulb, Code, Users, Briefcase, 
  ChevronDown, ChevronUp, Loader2, Sparkles, Star, X
} from 'lucide-react';

const InterviewPrep = ({ extractedText, parsedResume }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [questions, setQuestions] = useState(null);
  const [jobDescription, setJobDescription] = useState('');
  const [expandedSections, setExpandedSections] = useState({
    technical: true,
    behavioral: true,
    roleSpecific: true,
    tips: true,
  });

  const handleGenerateQuestions = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch('/api/interview-questions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          extractedText,
          parsedResume,
          jobDescription: jobDescription.trim() || undefined,
        }),
      });

      const data = await response.json();

      if (data.success) {
        setQuestions(data.questions);
      } else {
        setError('Failed to generate interview questions');
      }
    } catch (err) {
      setError('Failed to connect to server');
      console.error('Interview questions error:', err);
    } finally {
      setLoading(false);
    }
  };

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const QuestionSection = ({ title, icon: Icon, questions, sectionKey }) => (
    <div className="bg-slate-700/50 rounded-xl overflow-hidden border border-slate-600">
      <button
        onClick={() => toggleSection(sectionKey)}
        className="w-full p-4 flex items-center justify-between hover:bg-slate-700 transition-colors"
      >
        <div className="flex items-center gap-3">
          <Icon className="w-5 h-5 text-blue-400" />
          <h3 className="font-semibold text-white">{title}</h3>
          <span className="bg-blue-500/20 text-blue-400 px-2 py-0.5 rounded-full text-xs">
            {questions.length}
          </span>
        </div>
        {expandedSections[sectionKey] ? (
          <ChevronUp className="w-5 h-5 text-slate-400" />
        ) : (
          <ChevronDown className="w-5 h-5 text-slate-400" />
        )}
      </button>

      <AnimatePresence>
        {expandedSections[sectionKey] && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            className="border-t border-slate-600"
          >
            <div className="p-4 space-y-3">
              {questions.map((question, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-slate-800/50 p-4 rounded-lg border-l-4 border-blue-500"
                >
                  <p className="text-slate-200">{question}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-strong rounded-3xl p-10 border border-white/10 relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 blur-[100px] -mr-32 -mt-32 rounded-full"></div>
      
      <div className="flex items-center space-x-6 mb-12 relative z-10">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-2xl border border-white/10">
          <MessageSquare className="w-8 h-8 text-white" />
        </div>
        <div>
          <h2 className="text-3xl font-black text-white tracking-tight uppercase">Interview Prep</h2>
          <p className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Neural Question Synthesis</p>
        </div>
      </div>

      {!questions ? (
        <div className="space-y-8 relative z-10">
          <div className="p-8 rounded-3xl bg-white/5 border border-white/10 group focus-within:border-blue-500/50 transition-all">
            <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest mb-4 ml-1">
              Target Job Description
            </label>
            <textarea
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Paste the target role specifications here to calibrate the AI..."
              className="w-full h-40 bg-transparent text-gray-200 placeholder-gray-600 focus:outline-none resize-none text-base font-medium leading-relaxed"
            />
            <div className="mt-4 flex items-center gap-2 text-[10px] font-black text-gray-600 uppercase tracking-widest">
              <Sparkles className="w-3 h-3" />
              <span>Tailored calibration enabled</span>
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.01, y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleGenerateQuestions}
            disabled={loading || !extractedText}
            className="w-full flex items-center justify-center gap-3 bg-white text-black py-6 rounded-2xl transition-all font-black text-xl shadow-xl hover:shadow-[0_20px_50px_rgba(255,255,255,0.1)] disabled:opacity-50"
          >
            {loading ? (
              <>
                <Loader2 className="w-6 h-6 animate-spin" />
                SYNTHESIZING...
              </>
            ) : (
              <>
                <Sparkles className="w-6 h-6" />
                GENERATE QUESTIONS
              </>
            )}
          </motion.button>

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-red-500/10 border border-red-500/20 text-red-400 p-6 rounded-2xl flex items-center gap-4"
            >
              <div className="w-10 h-10 rounded-xl bg-red-500/10 flex items-center justify-center flex-shrink-0">
                <X className="w-5 h-5" />
              </div>
              <p className="font-bold text-sm">{error}</p>
            </motion.div>
          )}

          {!extractedText && (
            <div className="text-center py-12">
              <div className="w-20 h-20 mx-auto rounded-[2rem] bg-white/5 border border-white/5 flex items-center justify-center mb-6 opacity-30">
                <MessageSquare className="w-10 h-10 text-gray-400" />
              </div>
              <p className="text-gray-500 font-black uppercase tracking-widest text-xs">Awaiting primary signal analysis...</p>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-6 relative z-10">
          <div className="flex items-center justify-between mb-4">
            <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">
              Extracted from {jobDescription ? 'Tailored Profile' : 'General Profile'}
            </p>
            <button
              onClick={() => setQuestions(null)}
              className="text-[10px] font-black text-blue-400 hover:text-blue-300 transition-colors uppercase tracking-widest"
            >
              Re-calibrate
            </button>
          </div>

          <div className="space-y-4">
            <QuestionSection
              title="Technical Logic"
              icon={Code}
              questions={questions.technicalQuestions}
              sectionKey="technical"
            />

            <QuestionSection
              title="Behavioral Dynamics"
              icon={Users}
              questions={questions.behavioralQuestions}
              sectionKey="behavioral"
            />

            <QuestionSection
              title="Operational Strategy"
              icon={Briefcase}
              questions={questions.roleSpecificQuestions}
              sectionKey="roleSpecific"
            />

            <div className="relative group/tips">
              <div className="absolute inset-0 bg-purple-500/5 rounded-3xl blur-xl"></div>
              <div className="relative glass-strong rounded-3xl overflow-hidden border border-white/5">
                <button
                  onClick={() => toggleSection('tips')}
                  className="w-full p-6 flex items-center justify-between hover:bg-white/5 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center border border-purple-500/20">
                      <Lightbulb className="w-6 h-6 text-purple-400" />
                    </div>
                    <div className="text-left">
                      <h3 className="text-lg font-black text-white tracking-tight uppercase">Elite Tips</h3>
                      <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">High-fidelity advice</p>
                    </div>
                  </div>
                  {expandedSections.tips ? (
                    <ChevronUp className="w-5 h-5 text-gray-500" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-500" />
                  )}
                </button>

                <AnimatePresence>
                  {expandedSections.tips && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="border-t border-white/5"
                    >
                      <div className="p-6 space-y-4">
                        {questions.tips.map((tip, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.05 }}
                            className="flex items-start gap-4 bg-white/5 p-5 rounded-2xl border border-white/5"
                          >
                            <Star className="w-4 h-4 text-purple-400 mt-0.5 flex-shrink-0" />
                            <p className="text-gray-300 text-sm font-medium leading-relaxed">{tip}</p>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default InterviewPrep;

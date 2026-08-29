import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  GitCompare, FileText, TrendingUp, TrendingDown, Minus,
  ArrowRight, CheckCircle, XCircle, Loader2, Upload
} from 'lucide-react';

const ResumeComparison = () => {
  const [resume1, setResume1] = useState({ file: null, text: '', name: '' });
  const [resume2, setResume2] = useState({ file: null, text: '', name: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [comparison, setComparison] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');

  const handleFileUpload = async (file, setResume) => {
    if (!file) return;

    const formData = new FormData();
    formData.append('resume', file);

    try {
      const response = await fetch('/api/upload-resume', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        // Extract text from the file
        let extractedText = '';
        if (file.type === 'application/pdf') {
          // For PDF, we'll need to use the frontend PDF extractor
          const { extractTextFromPDF } = await import('../utils/pdfExtractor');
          const extResult = await extractTextFromPDF(file);
          extractedText = typeof extResult === 'object' && extResult.text ? extResult.text : extResult;
        } else {
          // For other formats, we'll need to handle differently
          extractedText = 'Text extraction not implemented for this format yet';
        }

        setResume({
          file,
          text: extractedText,
          name: file.name,
        });
      }
    } catch (err) {
      console.error('Upload error:', err);
      setError('Failed to upload file');
    }
  };

  const handleCompare = async () => {
    if (!resume1.text || !resume2.text) {
      setError('Please upload both resumes to compare');
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const response = await fetch('/api/compare-resumes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          resume1Text: resume1.text,
          resume2Text: resume2.text,
          resume1Name: resume1.name,
          resume2Name: resume2.name,
        }),
      });

      const data = await response.json();

      if (data.success) {
        setComparison(data.comparison);
      } else {
        setError('Failed to compare resumes');
      }
    } catch (err) {
      setError('Failed to connect to server');
      console.error('Compare error:', err);
    } finally {
      setLoading(false);
    }
  };

  const FileUploadCard = ({ resume, setResume, label }) => (
    <div className="bg-slate-700/50 rounded-xl p-6 border border-slate-600">
      <h3 className="font-semibold text-white mb-4">{label}</h3>

      {!resume.file ? (
        <label
          htmlFor={`upload-${label.toLowerCase().replace(' ', '-')}`}
          className="border-2 border-dashed border-slate-500 rounded-lg p-8 text-center hover:border-blue-500 transition-colors cursor-pointer block relative"
        >
          <Upload className="w-12 h-12 mx-auto mb-4 text-slate-400" />
          <input
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={(e) => handleFileUpload(e.target.files[0], setResume)}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer hidden"
            id={`upload-${label.toLowerCase().replace(' ', '-')}`}
          />
          <div>
            <p className="text-slate-300 mb-2">Click to upload</p>
            <p className="text-sm text-slate-500">PDF documents</p>
          </div>
        </label>
      ) : (
        <div className="space-y-3">
          <div className="flex items-center justify-between bg-slate-800 p-3 rounded-lg">
            <div className="flex items-center gap-3">
              <FileText className="w-5 h-5 text-blue-400" />
              <span className="text-slate-200 truncate">{resume.name}</span>
            </div>
            <button
              onClick={() => setResume({ file: null, text: '', name: '' })}
              className="text-red-400 hover:text-red-300 transition-colors"
            >
              <XCircle className="w-5 h-5" />
            </button>
          </div>
          <p className="text-sm text-green-400 flex items-center gap-2">
            <CheckCircle className="w-4 h-4" />
            Ready to compare
          </p>
        </div>
      )}
    </div>
  );

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-green-400';
    if (score >= 60) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getScoreBg = (score) => {
    if (score >= 80) return 'bg-green-500/20 border-green-500/50';
    if (score >= 60) return 'bg-yellow-500/20 border-yellow-500/50';
    return 'bg-red-500/20 border-red-500/50';
  };

  return (
    <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700">
      <div className="flex items-center gap-3 mb-6">
        <GitCompare className="w-6 h-6 text-blue-400" />
        <h2 className="text-xl font-bold text-white">Resume Comparison</h2>
      </div>

      {!comparison ? (
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <FileUploadCard resume={resume1} setResume={setResume1} label="Resume 1" />
            <FileUploadCard resume={resume2} setResume={setResume2} label="Resume 2" />
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleCompare}
            disabled={loading || !resume1.text || !resume2.text}
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 disabled:from-slate-600 disabled:to-slate-600 disabled:cursor-not-allowed text-white py-4 px-6 rounded-xl transition-all font-medium"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Comparing Resumes...
              </>
            ) : (
              <>
                <GitCompare className="w-5 h-5" />
                Compare Resumes
              </>
            )}
          </motion.button>

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-red-500/20 border border-red-500/50 text-red-300 p-4 rounded-lg"
            >
              {error}
            </motion.div>
          )}
        </div>
      ) : (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-white">Comparison Results</h3>
            <button
              onClick={() => {
                setComparison(null);
                setResume1({ file: null, text: '', name: '' });
                setResume2({ file: null, text: '', name: '' });
              }}
              className="text-sm text-blue-400 hover:text-blue-300 transition-colors"
            >
              Compare New Resumes
            </button>
          </div>

          {/* Winner Banner */}
          <div className={`p-4 rounded-xl border ${getScoreBg(comparison.comparison.betterResume === comparison.resume1.name ? comparison.resume1.score : comparison.resume2.score)}`}>
            <div className="flex items-center justify-center gap-3">
              <TrendingUp className="w-6 h-6" />
              <span className="text-lg font-bold">
                {comparison.comparison.betterResume} performs better
              </span>
            </div>
          </div>

          {/* Score Comparison */}
          <div className="grid grid-cols-2 gap-6">
            <div className={`p-6 rounded-xl border ${getScoreBg(comparison.resume1.score)}`}>
              <h4 className="text-sm text-slate-400 mb-2">{comparison.resume1.name}</h4>
              <div className={`text-4xl font-bold ${getScoreColor(comparison.resume1.score)}`}>
                {comparison.resume1.score}
              </div>
              <p className="text-sm text-slate-400 mt-1">ATS Score</p>
              <p className="text-sm text-slate-400 mt-2">
                {comparison.resume1.skillsCount} skills found
              </p>
            </div>

            <div className={`p-6 rounded-xl border ${getScoreBg(comparison.resume2.score)}`}>
              <h4 className="text-sm text-slate-400 mb-2">{comparison.resume2.name}</h4>
              <div className={`text-4xl font-bold ${getScoreColor(comparison.resume2.score)}`}>
                {comparison.resume2.score}
              </div>
              <p className="text-sm text-slate-400 mt-1">ATS Score</p>
              <p className="text-sm text-slate-400 mt-2">
                {comparison.resume2.skillsCount} skills found
              </p>
            </div>
          </div>

          {/* Score Difference */}
          <div className="bg-slate-700/50 rounded-xl p-4 border border-slate-600">
            <div className="flex items-center justify-center gap-4">
              <span className="text-slate-400">Score Difference:</span>
              <div className="flex items-center gap-2">
                {comparison.comparison.scoreDifference > 0 ? (
                  <TrendingUp className="w-5 h-5 text-green-400" />
                ) : comparison.comparison.scoreDifference < 0 ? (
                  <TrendingDown className="w-5 h-5 text-red-400" />
                ) : (
                  <Minus className="w-5 h-5 text-gray-400" />
                )}
                <span className={`text-2xl font-bold ${getScoreColor(Math.abs(comparison.comparison.scoreDifference))}`}>
                  {Math.abs(comparison.comparison.scoreDifference)}
                </span>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-2 border-b border-slate-600">
            {['overview', 'common', 'unique1', 'unique2'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 text-sm font-medium transition-colors ${activeTab === tab
                  ? 'text-blue-400 border-b-2 border-blue-400'
                  : 'text-slate-400 hover:text-slate-300'
                  }`}
              >
                {tab === 'overview' && 'Overview'}
                {tab === 'common' && 'Common Skills'}
                {tab === 'unique1' && `Unique to ${comparison.resume1.name}`}
                {tab === 'unique2' && `Unique to ${comparison.resume2.name}`}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <AnimatePresence mode="wait">
            {activeTab === 'overview' && (() => {
              // Calculate side-by-side checks dynamically
              const getChecks = (text, parsedResume) => {
                const lower = (text || '').toLowerCase();
                const hasEmail = !!parsedResume.email;
                const hasPhone = !!parsedResume.phone;
                const hasLinkedIn = /linkedin\.com\//i.test(lower);
                const hasGitHub = /github\.com\//i.test(lower);
                const hasSummary = /summary|objective|profile/i.test(lower);
                const hasExp = /experience|employment|work history/i.test(lower);
                const hasEdu = /education|academic/i.test(lower);
                const hasSkills = /skills|expertise|competencies/i.test(lower);
                const hasMetrics = /\b(\d+%|\d+x|\$[\d,]+|\d+\s+users)\b/i.test(lower);
                const hasActVerbs = /\b(developed|implemented|designed|built|managed|led|created|improved|optimized|launched)\b/i.test(lower);
                const hasNoTables = !/(\|.+\|.+\|)/.test(lower);

                return {
                  hasEmail, hasPhone, hasLinkedIn, hasGitHub,
                  hasSummary, hasExp, hasEdu, hasSkills,
                  hasMetrics, hasActVerbs, hasNoTables
                };
              };

              const c1 = getChecks(resume1.text, comparison.resume1);
              const c2 = getChecks(resume2.text, comparison.resume2);

              const rows = [
                { label: 'Candidate Name', val1: comparison.resume1.name, val2: comparison.resume2.name, check1: true, check2: true },
                { label: 'Email Address', val1: comparison.resume1.email || 'Missing', val2: comparison.resume2.email || 'Missing', check1: c1.hasEmail, check2: c2.hasEmail, fix: 'Add a professional email' },
                { label: 'Phone Number', val1: comparison.resume1.phone || 'Missing', val2: comparison.resume2.phone || 'Missing', check1: c1.hasPhone, check2: c2.hasPhone, fix: 'Add active phone number with area code' },
                { label: 'LinkedIn Profile', val1: c1.hasLinkedIn ? 'Included' : 'Missing', val2: c2.hasLinkedIn ? 'Included' : 'Missing', check1: c1.hasLinkedIn, check2: c2.hasLinkedIn, fix: 'Add linkedin.com/in/yourname' },
                { label: 'GitHub Link', val1: c1.hasGitHub ? 'Included' : 'Missing', val2: c2.hasGitHub ? 'Included' : 'Missing', check1: c1.hasGitHub, check2: c2.hasGitHub, fix: 'Include your coding portfolio link' },
                { label: 'Professional Summary', val1: c1.hasSummary ? 'Detected' : 'Missing', val2: c2.hasSummary ? 'Detected' : 'Missing', check1: c1.hasSummary, check2: c2.hasSummary, fix: 'Add a brief professional summary at top' },
                { label: 'Work History Section', val1: c1.hasExp ? 'Detected' : 'Missing', val2: c2.hasExp ? 'Detected' : 'Missing', check1: c1.hasExp, check2: c2.hasExp, fix: 'Define work experience with dates' },
                { label: 'Education Section', val1: c1.hasEdu ? 'Detected' : 'Missing', val2: c2.hasEdu ? 'Detected' : 'Missing', check1: c1.hasEdu, check2: c2.hasEdu, fix: 'Add your schools, degree types, and graduation years' },
                { label: 'Skills Section', val1: c1.hasSkills ? 'Detected' : 'Missing', val2: c2.hasSkills ? 'Detected' : 'Missing', check1: c1.hasSkills, check2: c2.hasSkills, fix: 'Add a skills block loaded with keywords' },
                { label: 'Measurable Metrics', val1: c1.hasMetrics ? 'Strong' : 'Weak/None', val2: c2.hasMetrics ? 'Strong' : 'Weak/None', check1: c1.hasMetrics, check2: c2.hasMetrics, fix: 'Express achievements with percentages/numbers' },
                { label: 'Action Verbs', val1: c1.hasActVerbs ? 'Good use' : 'Lacking', val2: c2.hasActVerbs ? 'Good use' : 'Lacking', check1: c1.hasActVerbs, check2: c2.hasActVerbs, fix: 'Begin bullets with active words (e.g. Developed, Orchestrated)' },
                { label: 'No Complex Tables', val1: c1.hasNoTables ? 'Clean' : 'Contains Tables', val2: c2.hasNoTables ? 'Clean' : 'Contains Tables', check1: c1.hasNoTables, check2: c2.hasNoTables, fix: 'Remove visual tables — ATS parses lists better' }
              ];

              return (
                <motion.div
                  key="overview"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-6"
                >
                  {/* side by side comparison table */}
                  <div className="bg-slate-900/80 rounded-2xl border border-slate-700 overflow-hidden">
                    <div className="grid grid-cols-3 bg-slate-800/80 px-6 py-4 border-b border-slate-700">
                      <span className="text-xs font-black uppercase text-gray-400 tracking-wider">ATS Criteria</span>
                      <span className="text-xs font-black uppercase text-blue-400 tracking-wider text-center">{comparison.resume1.name}</span>
                      <span className="text-xs font-black uppercase text-purple-400 tracking-wider text-center">{comparison.resume2.name}</span>
                    </div>

                    <div className="divide-y divide-slate-800">
                      {rows.map((row, idx) => (
                        <div key={idx} className="grid grid-cols-3 px-6 py-4 items-center hover:bg-slate-800/20 transition-colors">
                          {/* Label */}
                          <div className="flex flex-col">
                            <span className="text-sm font-semibold text-white">{row.label}</span>
                            {!row.check1 && !row.check2 && row.fix && (
                              <span className="text-[10px] text-gray-500 font-medium mt-0.5">💡 {row.fix}</span>
                            )}
                          </div>

                          {/* Resume 1 */}
                          <div className="flex flex-col items-center justify-center gap-1">
                            <div className="flex items-center gap-2">
                              {row.check1 ? (
                                <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                              ) : (
                                <XCircle className="w-4 h-4 text-red-500 flex-shrink-0" />
                              )}
                              <span className={`text-xs font-semibold ${row.check1 ? 'text-slate-350' : 'text-red-400 font-bold'}`}>
                                {row.val1}
                              </span>
                            </div>
                            {!row.check1 && row.fix && (
                              <span className="text-[9px] text-red-400/80 text-center font-medium">Fix: {row.fix}</span>
                            )}
                          </div>

                          {/* Resume 2 */}
                          <div className="flex flex-col items-center justify-center gap-1">
                            <div className="flex items-center gap-2">
                              {row.check2 ? (
                                <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                              ) : (
                                <XCircle className="w-4 h-4 text-red-500 flex-shrink-0" />
                              )}
                              <span className={`text-xs font-semibold ${row.check2 ? 'text-slate-350' : 'text-red-400 font-bold'}`}>
                                {row.val2}
                              </span>
                            </div>
                            {!row.check2 && row.fix && (
                              <span className="text-[9px] text-red-400/80 text-center font-medium">Fix: {row.fix}</span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })()}

            {activeTab === 'common' && (
              <motion.div
                key="common"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <div className="bg-slate-700/50 rounded-xl p-4 border border-slate-600">
                  <h4 className="font-semibold text-white mb-3">
                    Common Skills ({comparison.comparison.commonSkills.length})
                  </h4>
                  {comparison.comparison.commonSkills.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {comparison.comparison.commonSkills.map((skill, index) => (
                        <span
                          key={index}
                          className="bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full text-sm"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="text-slate-400">No common skills found</p>
                  )}
                </div>
              </motion.div>
            )}

            {activeTab === 'unique1' && (
              <motion.div
                key="unique1"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <div className="bg-slate-700/50 rounded-xl p-4 border border-slate-600">
                  <h4 className="font-semibold text-white mb-3">
                    Unique to {comparison.resume1.name} ({comparison.comparison.uniqueToResume1.length})
                  </h4>
                  {comparison.comparison.uniqueToResume1.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {comparison.comparison.uniqueToResume1.map((skill, index) => (
                        <span
                          key={index}
                          className="bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full text-sm"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="text-slate-400">No unique skills found</p>
                  )}
                </div>
              </motion.div>
            )}

            {activeTab === 'unique2' && (
              <motion.div
                key="unique2"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <div className="bg-slate-700/50 rounded-xl p-4 border border-slate-600">
                  <h4 className="font-semibold text-white mb-3">
                    Unique to {comparison.resume2.name} ({comparison.comparison.uniqueToResume2.length})
                  </h4>
                  {comparison.comparison.uniqueToResume2.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {comparison.comparison.uniqueToResume2.map((skill, index) => (
                        <span
                          key={index}
                          className="bg-green-500/20 text-green-300 px-3 py-1 rounded-full text-sm"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="text-slate-400">No unique skills found</p>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
};

export default ResumeComparison;

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  History, Clock, TrendingUp, TrendingDown, Minus, 
  Trash2, GitCompare, X, ChevronDown, ChevronUp 
} from 'lucide-react';

const ResumeHistory = ({ userId, onSelectVersion, currentAnalysis }) => {
  const [versions, setVersions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [expandedVersions, setExpandedVersions] = useState({});
  const [compareMode, setCompareMode] = useState(false);
  const [selectedForCompare, setSelectedForCompare] = useState([]);

  useEffect(() => {
    fetchVersions();
  }, [userId]);

  const fetchVersions = async () => {
    try {
      setLoading(true);
      const response = await fetch(`/api/resume-versions/${userId}`);
      const data = await response.json();
      
      if (data.success) {
        setVersions(data.versions);
      } else {
        setError('Failed to load resume versions');
      }
    } catch (err) {
      setError('Failed to connect to server');
      console.error('Fetch versions error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteVersion = async (versionId) => {
    if (!confirm('Are you sure you want to delete this version?')) return;

    try {
      const response = await fetch(
        `/api/resume-versions/${userId}/${versionId}`,
        { method: 'DELETE' }
      );
      
      if (response.ok) {
        setVersions(versions.filter(v => v.id !== versionId));
      }
    } catch (err) {
      console.error('Delete version error:', err);
    }
  };

  const handleSelectForCompare = (versionId) => {
    if (selectedForCompare.includes(versionId)) {
      setSelectedForCompare(selectedForCompare.filter(id => id !== versionId));
    } else if (selectedForCompare.length < 2) {
      setSelectedForCompare([...selectedForCompare, versionId]);
    }
  };

  const handleCompareVersions = async () => {
    if (selectedForCompare.length !== 2) return;

    try {
      const response = await fetch('/api/resume-versions/compare', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId,
          versionId1: selectedForCompare[0],
          versionId2: selectedForCompare[1],
        }),
      });

      const data = await response.json();
      if (data.success) {
        onSelectVersion(data.comparison);
      }
    } catch (err) {
      console.error('Compare versions error:', err);
    }
  };

  const toggleExpand = (versionId) => {
    setExpandedVersions(prev => ({
      ...prev,
      [versionId]: !prev[versionId],
    }));
  };

  const getScoreIcon = (diff) => {
    if (diff > 0) return <TrendingUp className="w-4 h-4 text-green-400" />;
    if (diff < 0) return <TrendingDown className="w-4 h-4 text-red-400" />;
    return <Minus className="w-4 h-4 text-gray-400" />;
  };

  if (loading) {
    return (
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700">
        <div className="flex items-center justify-center h-32">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700">
        <p className="text-red-400 text-center">{error}</p>
      </div>
    );
  }

  return (
    <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <History className="w-6 h-6 text-blue-400" />
          <h2 className="text-xl font-bold text-white">Resume History</h2>
          <span className="bg-blue-500/20 text-blue-400 px-3 py-1 rounded-full text-sm">
            {versions.length} versions
          </span>
        </div>
        <button
          onClick={() => setCompareMode(!compareMode)}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
            compareMode
              ? 'bg-purple-500/20 text-purple-400 border border-purple-500/50'
              : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
          }`}
        >
          <GitCompare className="w-4 h-4" />
          {compareMode ? 'Exit Compare' : 'Compare'}
        </button>
      </div>

      {compareMode && selectedForCompare.length > 0 && (
        <div className="mb-4 p-4 bg-purple-500/10 border border-purple-500/30 rounded-lg">
          <p className="text-purple-300 text-sm mb-2">
            {selectedForCompare.length === 1 ? 'Select one more version to compare' : 'Ready to compare'}
          </p>
          {selectedForCompare.length === 2 && (
            <button
              onClick={handleCompareVersions}
              className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-lg transition-all"
            >
              Compare Selected Versions
            </button>
          )}
        </div>
      )}

      {versions.length === 0 ? (
        <div className="text-center py-12 text-slate-400">
          <History className="w-16 h-16 mx-auto mb-4 opacity-50" />
          <p>No resume versions saved yet</p>
          <p className="text-sm mt-2">Analyze a resume to save your first version</p>
        </div>
      ) : (
        <div className="space-y-4">
          {versions.map((version, index) => {
            const prevVersion = versions[index + 1];
            const scoreDiff = prevVersion
              ? version.analysisResult.matchScore - prevVersion.analysisResult.matchScore
              : null;

            return (
              <motion.div
                key={version.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-slate-700/50 rounded-xl overflow-hidden border border-slate-600"
              >
                <div className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      {compareMode && (
                        <input
                          type="checkbox"
                          checked={selectedForCompare.includes(version.id)}
                          onChange={() => handleSelectForCompare(version.id)}
                          className="w-5 h-5 rounded border-slate-500 bg-slate-600 text-purple-500 focus:ring-purple-500"
                        />
                      )}
                      <div>
                        <h3 className="font-semibold text-white">{version.versionLabel}</h3>
                        <div className="flex items-center gap-2 text-sm text-slate-400 mt-1">
                          <Clock className="w-3 h-3" />
                          {new Date(version.createdAt).toLocaleString()}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      {scoreDiff !== null && (
                        <div className="flex items-center gap-2">
                          {getScoreIcon(scoreDiff)}
                          <span className={`text-sm font-medium ${
                            scoreDiff > 0 ? 'text-green-400' : scoreDiff < 0 ? 'text-red-400' : 'text-gray-400'
                          }`}>
                            {scoreDiff > 0 ? '+' : ''}{scoreDiff}
                          </span>
                        </div>
                      )}
                      <div className="text-right">
                        <div className="text-2xl font-bold text-blue-400">
                          {version.analysisResult.matchScore}
                        </div>
                        <div className="text-xs text-slate-400">Score</div>
                      </div>
                      <button
                        onClick={() => toggleExpand(version.id)}
                        className="p-2 hover:bg-slate-600 rounded-lg transition-colors"
                      >
                        {expandedVersions[version.id] ? (
                          <ChevronUp className="w-5 h-5 text-slate-400" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-slate-400" />
                        )}
                      </button>
                      <button
                        onClick={() => handleDeleteVersion(version.id)}
                        className="p-2 hover:bg-red-500/20 rounded-lg transition-colors group"
                      >
                        <Trash2 className="w-5 h-5 text-slate-400 group-hover:text-red-400" />
                      </button>
                    </div>
                  </div>
                </div>

                <AnimatePresence>
                  {expandedVersions[version.id] && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: 'auto' }}
                      exit={{ height: 0 }}
                      className="border-t border-slate-600"
                    >
                      <div className="p-4 space-y-4">
                        <div>
                          <h4 className="text-sm font-medium text-slate-300 mb-2">Skills Found</h4>
                          <div className="flex flex-wrap gap-2">
                            {version.analysisResult.skillsFound.map((skill, i) => (
                              <span
                                key={i}
                                className="bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full text-sm"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>

                        {version.analysisResult.missingSkills.length > 0 && (
                          <div>
                            <h4 className="text-sm font-medium text-slate-300 mb-2">Missing Skills</h4>
                            <div className="flex flex-wrap gap-2">
                              {version.analysisResult.missingSkills.map((skill, i) => (
                                <span
                                  key={i}
                                  className="bg-red-500/20 text-red-300 px-3 py-1 rounded-full text-sm"
                                >
                                  {skill}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}

                        <div>
                          <h4 className="text-sm font-medium text-slate-300 mb-2">Summary</h4>
                          <p className="text-sm text-slate-400">{version.analysisResult.summary}</p>
                        </div>

                        <button
                          onClick={() => onSelectVersion(version)}
                          className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg transition-all"
                        >
                          Load This Version
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ResumeHistory;

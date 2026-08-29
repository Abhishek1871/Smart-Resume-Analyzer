import React, { useState, useCallback, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileText, Download, RefreshCw, Sparkles, X, Loader2,
  User, Edit2, Camera, Mail, ShieldCheck, History, Briefcase,
  FileText as FileTextIcon, MessageSquare, GitCompare, Save, Eye,
  Target, TrendingUp, Award, Lightbulb, BookOpen, ArrowRight,
  Monitor, Server, Layers, BarChart3, Cloud, Smartphone, Shield,
  Database, CheckCircle, Palette, Star, GraduationCap, DollarSign, MapPin, LayoutTemplate, Bell
} from 'lucide-react';
import logo from '../assets/logo.png';
import { useAuth } from '../contexts/AuthContext';
import ScoreCard from '../components/ScoreCard';
import SkillTags from '../components/SkillTags';
import FileUpload from '../components/FileUpload';
import AISuggestions from '../components/AISuggestions';
import ResumeHistory from '../components/ResumeHistory';
import ExportReport from '../components/ExportReport';
import InterviewPrep from '../components/InterviewPrep';
import ResumeComparison from '../components/ResumeComparison';
import ResumeBuilder from '../components/ResumeBuilder';
import ResumeAuditPanel from '../components/ResumeAuditPanel';

// Utils
import { extractTextFromPDF, validatePDF, isResumePDF } from '../utils/pdfExtractor';
import { analyzeResume, simulateAIAnalysis } from '../utils/resumeAnalyzer';
import {
  saveAnalysisToFirestore,
  updateAnalysisInFirestore,
} from '../utils/firebase';
import { generateCoverLetter, downloadCoverLetter } from '../utils/coverLetterGenerator';
import { getRecommendations } from '../utils/jobRecommendations';
import { fetchBackend, isBackendAvailable, withTimeout } from '../utils/api';

const Dashboard = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user, updateUserProfile } = useAuth();

  // State
  const [file, setFile] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [extractionProgress, setExtractionProgress] = useState({ current: 0, total: 0 });
  const [analysisComplete, setAnalysisComplete] = useState(false);
  const [analysisData, setAnalysisData] = useState(null);
  const [error, setError] = useState(null);
  const [notResumePDFError, setNotResumePDFError] = useState(null);
  const [currentAnalysisId, setCurrentAnalysisId] = useState(null);
  const [extractedText, setExtractedText] = useState('');
  const [activeTab, setActiveTab] = useState(searchParams.get('tab') || 'analyze');

  // Sync tab and profile view with URL search params
  useEffect(() => {
    const tab = searchParams.get('tab');
    if (tab && tab !== activeTab) {
      setActiveTab(tab);
    }

    const profile = searchParams.get('profile');
    if (profile === 'true' && !showProfileEdit) {
      setShowProfileEdit(true);
    } else if (!profile && showProfileEdit) {
      // Don't auto-close if it was opened manually, 
      // but if the URL changed to NOT have profile, we might want to close it?
      // For now, just ensure it opens.
    }
  }, [searchParams, activeTab]); // Added activeTab to deps for consistency

  // Update URL when tab changes
  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    const newParams = new URLSearchParams(searchParams);
    newParams.set('tab', tabId);
    setSearchParams(newParams);
  };

  // Cover Letter Modal State
  const [showCoverLetterModal, setShowCoverLetterModal] = useState(false);
  const [coverLetterData, setCoverLetterData] = useState(null);
  const [coverLetterLoading, setCoverLetterLoading] = useState(false);
  const [coverLetterForm, setCoverLetterForm] = useState({
    position: '',
    company: ''
  });

  // Profile State
  const [showNamePrompt, setShowNamePrompt] = useState(false);
  const [newName, setNewName] = useState('');
  const [isUpdatingProfile, setIsUpdatingProfile] = useState(false);
  const [showProfileEdit, setShowProfileEdit] = useState(false);
  const [profileForm, setProfileForm] = useState({
    name: user?.displayName || '',
    email: user?.email || '',
    bio: user?.bio || ''
  });

  // Sync profile form with user data
  useEffect(() => {
    if (user) {
      setProfileForm({
        name: user.displayName || '',
        email: user.email || '',
        bio: user.bio || ''
      });
    }
  }, [user]);

  // Check if name is missing
  useEffect(() => {
    if (user && !user.displayName) {
      setShowNamePrompt(true);
    }
  }, [user]);

  /**
   * Handle Name Update (Onboarding)
   */
  const handleUpdateName = async () => {
    if (!newName.trim()) return;
    setIsUpdatingProfile(true);
    try {
      await updateUserProfile({ name: newName });
      setShowNamePrompt(false);
    } catch (err) {
      console.error(err);
      setError("Failed to update name");
    } finally {
      setIsUpdatingProfile(false);
    }
  };

  /**
   * Compress image before upload
   */
  const compressImage = async (file) => {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = (event) => {
        const img = new Image();
        img.src = event.target.result;
        img.onload = () => {
          const canvas = document.createElement('canvas');
          const MAX_WIDTH = 500;
          const MAX_HEIGHT = 500;
          let width = img.width;
          let height = img.height;

          if (width > height) {
            if (width > MAX_WIDTH) {
              height *= MAX_WIDTH / width;
              width = MAX_WIDTH;
            }
          } else {
            if (height > MAX_HEIGHT) {
              width *= MAX_HEIGHT / height;
              height = MAX_HEIGHT;
            }
          }

          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);

          canvas.toBlob((blob) => {
            const compressedFile = new File([blob], file.name, {
              type: 'image/jpeg',
              lastModified: Date.now(),
            });
            resolve(compressedFile);
          }, 'image/jpeg', 0.7);
        };
      };
    });
  };

  /**
   * Handle Profile Image Upload
   */
  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setIsUpdatingProfile(true);
    try {
      console.log('Original image size:', (file.size / 1024).toFixed(2), 'KB');
      const compressedFile = await compressImage(file);
      console.log('Compressed image size:', (compressedFile.size / 1024).toFixed(2), 'KB');

      const dataURL = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = () => reject(new Error('Failed to read image'));
        reader.readAsDataURL(compressedFile);
      });

      await updateUserProfile({ photoURL: dataURL });
    } catch (err) {
      console.error('Image upload failed:', err);
      setError(err?.message || 'Failed to upload image');
    } finally {
      setIsUpdatingProfile(false);
    }
  };

  /**
   * Handle file upload
   */
  const handleFileUpload = useCallback(async (uploadedFile) => {
    setFile(uploadedFile);
    setIsAnalyzing(true);
    setAnalysisComplete(false);
    setAnalysisData(null);
    setError(null);
    setUploadProgress(5);
    setExtractionProgress({ current: 0, total: 0 });

    try {
      // Step 1: Validate PDF (instant — no network)
      console.log('Validating PDF...');
      const validation = await validatePDF(uploadedFile);
      if (!validation.valid) {
        throw new Error(validation.error);
      }

      // Step 2: Extract text from PDF in the browser (works in production without backend)
      console.log('Extracting text from PDF...');
      setUploadProgress(10);
      const extractionResult = await extractTextFromPDF(uploadedFile, {
        onProgress: (current, total) => {
          setExtractionProgress({ current, total });
          if (total > 0) {
            setUploadProgress(10 + Math.round((current / total) * 50));
          }
        }
      });

      const extractedText = extractionResult.text;
      setExtractedText(extractedText);
      console.log('Extracted text length:', extractedText.length);

      if (!extractedText || extractedText.length < 10) {
        throw new Error(
          'Could not extract readable text from this PDF. ' +
          'Please ensure it is a text-based PDF (not a scanned image).'
        );
      }

      // Step 3: Check if the PDF is actually a resume
      const resumeCheck = isResumePDF(extractedText, uploadedFile.name);
      if (!resumeCheck.isResume) {
        setIsAnalyzing(false);
        setFile(null);
        setNotResumePDFError(resumeCheck.reason || 'This does not appear to be a resume PDF.');
        return;
      }

      // Step 4: Analyze resume (backend in dev, client-side in production)
      console.log('Analyzing resume...');
      setUploadProgress(70);
      let analysisResult;

      if (isBackendAvailable()) {
        try {
          const analyzeResponse = await fetchBackend('/api/analyze-resume', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ extractedText, fileName: uploadedFile.name })
          });

          if (analyzeResponse) {
            const data = await analyzeResponse.json();
            analysisResult = data.result;
            if (data.parsedResume) {
              analysisResult.parsedResume = data.parsedResume;
            }
          } else {
            throw new Error('Backend analysis unavailable');
          }
        } catch (analysisError) {
          console.warn('Backend analysis failed, using client-side analysis:', analysisError);
          analysisResult = await simulateAIAnalysis(extractedText);
        }
      } else {
        analysisResult = await simulateAIAnalysis(extractedText);
      }

      setUploadProgress(90);

      // Show results immediately — cloud save is optional and must not block
      setAnalysisData({
        ...analysisResult,
        fileName: uploadedFile.name,
        fileSize: uploadedFile.size,
      });
      setAnalysisComplete(true);
      setUploadProgress(100);

      // Background: save to Firestore + optional cloud upload (dev backend only)
      const userId = user?.uid;
      if (userId) {
        (async () => {
          let uploadResult = { downloadURL: null, filePath: null };

          if (isBackendAvailable()) {
            try {
              const formData = new FormData();
              formData.append('resume', uploadedFile);
              const response = await fetchBackend('/api/upload-resume', {
                method: 'POST',
                body: formData,
              });
              if (response) {
                const payload = await response.json();
                const serverData = payload?.data || {};
                uploadResult = {
                  downloadURL: serverData.fileUrl || null,
                  filePath: serverData.filePath || null,
                };
              }
            } catch (e) {
              console.warn('Backend upload skipped:', e.message);
            }
          }

          try {
            const analysisId = await withTimeout(
              saveAnalysisToFirestore(userId, {
                resumeURL: uploadResult.downloadURL,
                fileName: uploadedFile.name,
                fileSize: uploadedFile.size,
                extractedText: extractedText.substring(0, 50000),
                analysisResult,
                filePath: uploadResult.filePath
              }),
              10000,
              'Firestore save'
            );
            setCurrentAnalysisId(analysisId);
            if (uploadResult.downloadURL) {
              setAnalysisData(prev => prev ? { ...prev, resumeURL: uploadResult.downloadURL } : prev);
            }
          } catch (firestoreError) {
            console.warn('Firestore save skipped:', firestoreError.message);
          }
        })();
      }

    } catch (err) {
      console.error('Resume analysis error:', err);
      setError(err.message || 'An unexpected error occurred. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  }, [user]);

  /**
   * Handle re-analysis of existing file
   */
  const handleReanalyze = useCallback(async () => {
    if (!file) return;
    await handleFileUpload(file);
  }, [file, handleFileUpload]);

  const handleClearFile = useCallback(() => {
    setFile(null);
    setAnalysisComplete(false);
    setAnalysisData(null);
    setExtractedText('');
    setUploadProgress(0);
    setExtractionProgress({ current: 0, total: 0 });
  }, []);

  const handleViewResume = useCallback(() => {
    let url = null;
    if (file) {
      url = URL.createObjectURL(file);
    } else if (analysisData?.resumeURL) {
      url = analysisData.resumeURL;
    } else if (analysisData?.filePath && isBackendAvailable()) {
      url = `http://localhost:5000/uploads/${analysisData.filePath.replace(/\\/g, '/')}`;
    }

    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
    } else {
      setError("Unable to view resume. The file may no longer be available locally.");
    }
  }, [file, analysisData]);

  /**
   * Generate cover letter
   */
  const handleGenerateCoverLetter = useCallback(() => {
    if (!analysisData?.parsedResume) {
      setError('Please analyze a resume first before generating a cover letter.');
      return;
    }
    setShowCoverLetterModal(true);
  }, [analysisData]);

  /**
   * Submit cover letter generation
   */
  const submitCoverLetterGeneration = useCallback(async () => {
    if (!coverLetterForm.position || !coverLetterForm.company) {
      return;
    }

    setCoverLetterLoading(true);
    try {
      const letter = generateCoverLetter({
        resumeData: analysisData?.parsedResume,
        position: coverLetterForm.position,
        company: coverLetterForm.company,
        userName: user?.displayName || user?.email?.split('@')[0] || 'Applicant',
        userEmail: user?.email || ''
      });

      setCoverLetterData(letter);
    } catch (err) {
      console.error('Cover letter generation error:', err);
      setError('Failed to generate cover letter. Please try again.');
    } finally {
      setCoverLetterLoading(false);
    }
  }, [analysisData, coverLetterForm, user]);

  /**
   * Download cover letter
   */
  const handleDownloadCoverLetter = useCallback(() => {
    if (coverLetterData) {
      const filename = `cover-letter-${coverLetterForm.company.replace(/\s+/g, '-')}.txt`;
      downloadCoverLetter(coverLetterData.content, filename);
    }
  }, [coverLetterData, coverLetterForm.company]);

  /**
   * Close cover letter modal and reset
   */
  const closeCoverLetterModal = useCallback(() => {
    setShowCoverLetterModal(false);
    setCoverLetterData(null);
    setCoverLetterForm({ position: '', company: '' });
  }, []);

  /**
   * Save current analysis as a version
   */
  const handleSaveVersion = useCallback(async () => {
    if (!analysisData || !extractedText) return;

    try {
      const response = await fetch('/api/resume-versions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user?.uid || 'anonymous',
          fileName: file?.name || 'resume.pdf',
          extractedText,
          parsedResume: analysisData.parsedResume,
          analysisResult: analysisData,
          versionLabel: `Version ${new Date().toLocaleDateString()} ${new Date().toLocaleTimeString()}`,
        }),
      });

      const data = await response.json();
      if (data.success) {
        console.log('Version saved:', data.version);
      }
    } catch (err) {
      console.error('Save version error:', err);
    }
  }, [analysisData, extractedText, file, user]);

  // Save version automatically after analysis
  useEffect(() => {
    if (analysisComplete && analysisData && extractedText) {
      handleSaveVersion();
    }
  }, [analysisComplete, analysisData, extractedText, handleSaveVersion]);

  // Derived data for display
  const parsed = analysisData?.parsedResume || {};
  const result = analysisData || {};
  // Advanced robust fallback from raw extractedText
  const getRobustSummary = () => {
    if (result?.summary && result.summary.length > 250) return result.summary;
    if (parsed?.summary && parsed.summary.length > 250) return parsed.summary;

    if (extractedText) {
      // Find text between Summary and next heading
      const summaryMatch = extractedText.match(/(?:PROFESSIONAL SUMMARY|SUMMARY|PROFILE)[\s\S]*?(?=AREAS OF EXPERTISE|EXPERIENCE|PROFESSIONAL EXPERIENCE|EDUCATION|SKILLS|$)/i);
      if (summaryMatch) {
        return summaryMatch[0].replace(/(?:PROFESSIONAL SUMMARY|SUMMARY|PROFILE):?/i, '').trim();
      }
    }

    return result?.summary || parsed?.summary || 'No summary detected in document.';
  };

  const getRobustExperience = () => {
    if (Array.isArray(result?.experience) && result.experience.length > 0) return result.experience;
    if (Array.isArray(parsed?.experience) && parsed.experience.length > 0) return parsed.experience;

    if (extractedText) {
      const expMatch = extractedText.match(/(?:PROFESSIONAL EXPERIENCE|EXPERIENCE|WORK HISTORY)[\s\S]*?(?=EDUCATION|PROJECTS|RELEVANT PROJECTS|SKILLS|$)/i);
      if (expMatch) {
        const rawText = expMatch[0].replace(/(?:PROFESSIONAL EXPERIENCE|EXPERIENCE|WORK HISTORY):?/i, '').trim();
        if (rawText.length > 20) return [rawText];
      }
    }
    return [];
  };

  const robustSummary = getRobustSummary();
  const robustExperience = getRobustExperience();


  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

      {/* ── Not-a-Resume Modal ── */}
      <AnimatePresence>
        {notResumePDFError && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center px-4 bg-black/80 backdrop-blur-md"
            onClick={() => setNotResumePDFError(null)}
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.85, opacity: 0, y: 30 }}
              transition={{ type: 'spring', stiffness: 300, damping: 24 }}
              className="relative max-w-md w-full rounded-3xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Gradient top bar */}
              <div className="h-1.5 w-full bg-gradient-to-r from-red-500 via-orange-400 to-yellow-400" />

              <div className="bg-[#0d1117] border border-white/10 rounded-b-3xl p-8 text-center">
                {/* Icon */}
                <div className="mx-auto mb-5 w-20 h-20 rounded-2xl bg-red-500/10 border border-red-500/30 flex items-center justify-center shadow-[0_0_30px_rgba(239,68,68,0.2)]">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
                  </svg>
                </div>

                {/* Title */}
                <h2 className="text-2xl font-black tracking-tight text-white mb-2">
                  Not a Resume PDF
                </h2>
                <p className="text-sm font-semibold text-red-400 uppercase tracking-widest mb-4">
                  Invalid Document Detected
                </p>

                {/* Reason */}
                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  {notResumePDFError}
                </p>

                {/* Tips */}
                <div className="bg-white/5 border border-white/10 rounded-2xl p-4 text-left mb-6 space-y-2">
                  <p className="text-xs font-bold text-gray-300 uppercase tracking-widest mb-1">A valid resume should contain:</p>
                  {['Work Experience or Employment History', 'Education / Qualifications', 'Skills or Competencies', 'Contact information (email / phone)'].map((tip) => (
                    <div key={tip} className="flex items-start gap-2">
                      <span className="mt-1 flex-shrink-0 w-4 h-4 rounded-full bg-cyan-400/20 border border-cyan-400/40 flex items-center justify-center">
                        <span className="block w-1.5 h-1.5 rounded-full bg-cyan-400" />
                      </span>
                      <span className="text-xs text-gray-400">{tip}</span>
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setNotResumePDFError(null)}
                  className="w-full py-4 rounded-2xl font-bold text-white bg-gradient-to-r from-cyan-500 to-blue-600 shadow-[0_6px_24px_rgba(6,182,212,0.35)] hover:shadow-[0_8px_32px_rgba(6,182,212,0.5)] transition-shadow"
                >
                  Upload a Resume PDF
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Loading Overlay */}
      <AnimatePresence>
        {isAnalyzing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center px-4"
          >
            <div className="rounded-3xl bg-slate-950/95 border border-white/10 p-8 text-center shadow-2xl max-w-md w-full">
              <div className="mb-6">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  className="mx-auto h-20 w-20"
                >
                  <Loader2 className="w-20 h-20 text-neon-blue" />
                </motion.div>
              </div>

              {/* Progress Steps */}
              <div className="space-y-3 mb-6">
                {uploadProgress < 70 && (
                  <div>
                    <div className="flex justify-between text-sm text-gray-400 mb-1">
                      <span>Reading PDF...</span>
                      <span>{uploadProgress}%</span>
                    </div>
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-neon-blue rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${uploadProgress}%` }}
                      />
                    </div>
                    {extractionProgress.total > 0 && (
                      <p className="text-xs text-gray-500 mt-1">
                        Page {extractionProgress.current} of {extractionProgress.total}
                      </p>
                    )}
                  </div>
                )}

                {uploadProgress >= 70 && uploadProgress < 100 && (
                  <div>
                    <div className="flex justify-between text-sm text-gray-400 mb-1">
                      <span>AI is analyzing your resume...</span>
                      <span>{uploadProgress}%</span>
                    </div>
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-neon-purple rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${uploadProgress}%` }}
                      />
                    </div>
                  </div>
                )}

                {uploadProgress >= 100 && (
                  <div className="text-sm text-neon-green flex items-center justify-center space-x-2">
                    <Sparkles className="w-4 h-4" />
                    <span>Finishing up...</span>
                  </div>
                )}
              </div>

              <p className="text-white text-xl font-semibold mb-2">Processing your resume...</p>
              <p className="text-gray-400 text-sm">This may take a few moments depending on the file size.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cover Letter Modal */}
      <AnimatePresence>
        {showCoverLetterModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center px-4 py-8"
            onClick={closeCoverLetterModal}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-slate-950 border border-white/10 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between p-6 border-b border-white/10">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-neon-purple to-neon-pink flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">Cover Letter Generator</h3>
                    <p className="text-sm text-gray-400">AI-generated cover letter based on your resume</p>
                  </div>
                </div>
                <button
                  onClick={closeCoverLetterModal}
                  className="p-2 rounded-lg hover:bg-white/5 text-gray-400 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 overflow-y-auto max-h-[calc(90vh-140px)]">
                {!coverLetterData ? (
                  <div className="space-y-4">
                    <p className="text-gray-300">
                      Enter the job details below to generate a personalized cover letter based on your resume.
                    </p>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Job Position</label>
                      <input
                        type="text"
                        value={coverLetterForm.position}
                        onChange={(e) => setCoverLetterForm({ ...coverLetterForm, position: e.target.value })}
                        placeholder="e.g., Senior Software Engineer"
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-neon-blue/50"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Company Name</label>
                      <input
                        type="text"
                        value={coverLetterForm.company}
                        onChange={(e) => setCoverLetterForm({ ...coverLetterForm, company: e.target.value })}
                        placeholder="e.g., Google"
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-neon-blue/50"
                      />
                    </div>
                    <motion.button
                      onClick={submitCoverLetterGeneration}
                      disabled={!coverLetterForm.position || !coverLetterForm.company || coverLetterLoading}
                      className="w-full py-3 rounded-xl bg-gradient-to-r from-neon-purple to-neon-pink text-white font-semibold flex items-center justify-center space-x-2 disabled:opacity-50"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {coverLetterLoading ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          <span>Generating...</span>
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-5 h-5" />
                          <span>Generate Cover Letter</span>
                        </>
                      )}
                    </motion.button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="bg-white/5 border border-white/10 rounded-xl p-6 font-mono text-sm text-gray-300 whitespace-pre-wrap leading-relaxed">
                      {coverLetterData.content}
                    </div>
                    <div className="flex space-x-3">
                      <motion.button
                        onClick={handleDownloadCoverLetter}
                        className="flex-1 py-3 rounded-xl bg-gradient-to-r from-neon-blue to-neon-purple text-white font-semibold flex items-center justify-center space-x-2"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <Download className="w-5 h-5" />
                        <span>Download</span>
                      </motion.button>
                      <motion.button
                        onClick={() => setCoverLetterData(null)}
                        className="flex-1 py-3 rounded-xl border border-white/20 text-white font-semibold hover:bg-white/5"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        Generate Another
                      </motion.button>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Name Prompt Modal */}
      <AnimatePresence>
        {showNamePrompt && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/90 flex items-center justify-center px-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="glass-strong p-6 md:p-10 rounded-[2.5rem] border border-white/10 max-w-md w-full text-center"
            >
              <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center mx-auto mb-8 shadow-[0_0_30px_rgba(6,182,212,0.3)]">
                <User className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-3xl font-black mb-4 tracking-tighter">WHAT'S YOUR NAME?</h2>
              <p className="text-gray-400 mb-8 font-medium">Please enter your full name to personalize your professional profile.</p>

              <input
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="John Doe"
                className="w-full px-6 py-4 rounded-2xl bg-white/5 border border-white/10 text-white text-lg font-bold placeholder-gray-600 mb-6 focus:outline-none focus:border-cyan-500/50"
              />

              <button
                onClick={handleUpdateName}
                disabled={isUpdatingProfile}
                className="w-full py-5 rounded-2xl bg-white text-black font-black text-xl hover:scale-[1.02] transition-transform disabled:opacity-50 shadow-[0_10px_30px_rgba(255,255,255,0.1)]"
              >
                {isUpdatingProfile ? 'SAVING...' : 'CONTINUE'}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header with Profile Toggle */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6"
      >
        <div className="flex items-center gap-5">
          <div className="w-16 h-16 rounded-[1.25rem] bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center shadow-2xl overflow-hidden border border-white/20">
            <img src={logo} alt="Solaris Logo" className="w-full h-full object-cover" />
          </div>
          <div>
            <h1 className="text-4xl md:text-5xl font-black text-white mb-1 tracking-tighter">
              SOLARIS<span className="text-cyan-400">DASH</span>
            </h1>
            <p className="text-gray-500 font-bold uppercase tracking-widest text-[9px]">Professional Analytics Engine</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div
            className="flex items-center gap-4 glass-strong px-6 py-3 rounded-2xl border border-white/5 cursor-pointer hover:border-white/20 transition-all group"
            onClick={() => {
              const newState = !showProfileEdit;
              setShowProfileEdit(newState);
              const newParams = new URLSearchParams(searchParams);
              if (newState) {
                newParams.set('profile', 'true');
              } else {
                newParams.delete('profile');
              }
              setSearchParams(newParams);
            }}
          >
            <div className="text-right hidden sm:block">
              <p className="text-sm font-black text-white">{user?.displayName || 'User'}</p>
              <p className="text-[10px] font-bold text-cyan-400 uppercase tracking-tighter">{user?.plan || 'Free'} Member</p>
            </div>
            <div className="relative">
              <div className="w-12 h-12 rounded-xl overflow-hidden border-2 border-white/10 group-hover:border-cyan-500/50 transition-colors bg-white/5 flex items-center justify-center">
                {user?.photoURL ? (
                  <img src={user.photoURL} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                  <User className="w-6 h-6 text-gray-500" />
                )}
              </div>
              <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-lg bg-cyan-500 flex items-center justify-center border-2 border-[#030712] shadow-lg">
                <Edit2 className="w-2.5 h-2.5 text-white" />
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Profile Sidebar/Edit Panel */}
      <AnimatePresence>
        {showProfileEdit && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="fixed right-0 top-0 h-full w-full md:w-[450px] z-[55] glass-strong backdrop-blur-3xl border-l border-white/10 p-6 md:p-10 shadow-[-50px_0_100px_rgba(0,0,0,0.5)] overflow-y-auto"
          >
            <div className="flex justify-between items-center mb-12">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center p-2 border border-cyan-500/20">
                  <img src={logo} alt="Logo" className="w-full h-full object-contain" />
                </div>
                <h2 className="text-2xl font-black tracking-tighter">PROFILE</h2>
              </div>
              <button
                onClick={() => {
                  setShowProfileEdit(false);
                  // Remove profile param from URL
                  const newParams = new URLSearchParams(searchParams);
                  newParams.delete('profile');
                  setSearchParams(newParams);
                }}
                className="p-3 rounded-xl hover:bg-white/5 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-10">
              {/* Profile Image Part */}
              <div className="flex flex-col items-center">
                <div className="relative group">
                  <div className="w-32 h-32 rounded-[2.5rem] overflow-hidden border-4 border-white/5 group-hover:border-cyan-500/50 transition-all shadow-2xl">
                    {user?.photoURL ? (
                      <img src={user.photoURL} alt="Large Profile" className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full bg-white/5 flex items-center justify-center">
                        <User className="w-12 h-12 text-gray-700" />
                      </div>
                    )}
                  </div>
                  <label className="absolute bottom-2 right-2 w-10 h-10 rounded-2xl bg-cyan-500 flex items-center justify-center border-4 border-[#030712] cursor-pointer hover:scale-110 transition-transform shadow-xl">
                    <Camera className="w-5 h-5 text-white" />
                    <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
                  </label>
                </div>
                <p className="mt-4 text-gray-500 text-xs font-bold uppercase tracking-widest">Global Identity Avatar</p>
              </div>

              {/* Editable Fields */}
              <div className="space-y-6">
                <div>
                  <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] block mb-3 ml-2">Display Name</label>
                  <div className="relative group">
                    <input
                      type="text"
                      value={profileForm.name}
                      onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                      className="w-full bg-white/5 border border-white/5 px-6 py-4 rounded-2xl text-white font-bold group-focus-within:border-cyan-500/50 transition-colors outline-none"
                    />
                    <Edit2 className="w-4 h-4 absolute right-6 top-1/2 -translate-y-1/2 text-cyan-400" />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] block mb-3 ml-2">Email Address</label>
                  <div className="relative group">
                    <input
                      type="email"
                      readOnly
                      value={profileForm.email}
                      className="w-full bg-white/5 border border-white/5 px-6 py-4 rounded-2xl text-gray-400 font-bold cursor-not-allowed outline-none"
                    />
                    <Edit2 className="w-4 h-4 absolute right-6 top-1/2 -translate-y-1/2 text-cyan-400" />
                  </div>
                  <p className="text-[9px] text-gray-600 mt-2 px-2 uppercase font-bold">Email cannot be changed directly</p>
                </div>

                <div>
                  <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] block mb-3 ml-2">Specialization</label>
                  <div className="relative group">
                    <input
                      type="text"
                      value={profileForm.bio}
                      onChange={(e) => setProfileForm({ ...profileForm, bio: e.target.value })}
                      className="w-full bg-white/5 border border-white/5 px-6 py-4 rounded-2xl text-white font-bold group-focus-within:border-cyan-500/50 transition-colors outline-none"
                    />
                    <Edit2 className="w-4 h-4 absolute right-6 top-1/2 -translate-y-1/2 text-cyan-400" />
                  </div>
                </div>
              </div>

              {/* Settings Section */}
              <div className="pt-6 border-t border-white/10 space-y-6">
                <h3 className="text-sm font-black text-white tracking-widest uppercase">Preferences & Settings</h3>

                <div className="space-y-4">
                  {/* Setting Toggle 1 */}
                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5 hover:border-white/10 transition-colors">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center">
                        <Bell className="w-5 h-5 text-blue-400" />
                      </div>
                      <div>
                        <p className="text-white font-bold text-sm">Email Notifications</p>
                        <p className="text-gray-500 text-xs">Receive alerts for job matches</p>
                      </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" defaultChecked className="sr-only peer" />
                      <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-cyan-500"></div>
                    </label>
                  </div>

                  {/* Setting Toggle 2 */}
                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5 hover:border-white/10 transition-colors">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center">
                        <Eye className="w-5 h-5 text-purple-400" />
                      </div>
                      <div>
                        <p className="text-white font-bold text-sm">Public Profile</p>
                        <p className="text-gray-500 text-xs">Allow recruiters to find you</p>
                      </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" />
                      <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-cyan-500"></div>
                    </label>
                  </div>

                  {/* Setting Toggle 3 */}
                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5 hover:border-white/10 transition-colors">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 rounded-xl bg-green-500/20 flex items-center justify-center">
                        <Shield className="w-5 h-5 text-green-400" />
                      </div>
                      <div>
                        <p className="text-white font-bold text-sm">Two-Factor Auth</p>
                        <p className="text-gray-500 text-xs">Extra security for your account</p>
                      </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" defaultChecked className="sr-only peer" />
                      <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-cyan-500"></div>
                    </label>
                  </div>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={async () => {
                  setIsUpdatingProfile(true);
                  try {
                    await updateUserProfile({ name: profileForm.name, bio: profileForm.bio });
                    setShowProfileEdit(false);
                  } catch (err) {
                    console.error('Profile update failed:', err);
                    setError(err?.message || 'Failed to update profile');
                  } finally {
                    setIsUpdatingProfile(false);
                  }
                }}
                className="w-full py-5 rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-600 text-white font-black text-xl shadow-[0_15px_40px_-10px_rgba(6,182,212,0.4)]"
              >
                {isUpdatingProfile ? 'SAVING...' : 'UPDATE PROFILE'}
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Tab Navigation */}
      <div className="mb-8 -mx-4 px-4 sm:mx-0 sm:px-0">
        <div className="flex flex-nowrap overflow-x-auto pb-4 sm:pb-0 sm:flex-wrap gap-2 bg-slate-800/50 p-2 rounded-2xl border border-slate-700 scrollbar-hide">
          {[
            { id: 'analyze', label: 'Analyze', icon: FileText },
            { id: 'audit', label: 'ATS Audit', icon: ShieldCheck },
            { id: 'history', label: 'History', icon: History },
            { id: 'jobs', label: 'Job Matches', icon: Briefcase },
            { id: 'builder', label: 'Builder', icon: LayoutTemplate },
            { id: 'cover-letter', label: 'Letters', icon: FileTextIcon },
            { id: 'interview', label: 'Interview', icon: MessageSquare },
            { id: 'compare', label: 'Compare', icon: GitCompare },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                if (tab.id === 'builder') {
                  navigate('/builder', { state: { parsedResume: analysisData?.parsedResume, extractedText } });
                } else {
                  handleTabChange(tab.id);
                }
              }}
              className={`flex items-center gap-2 px-4 py-3 rounded-xl transition-all font-medium whitespace-nowrap flex-shrink-0 ${activeTab === tab.id
                ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg'
                : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
                }`}
            >
              <tab.icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* File Upload - Only show on analyze tab */}
      {activeTab === 'analyze' && (
        <div className="mb-8">
          <FileUpload
            onFileUpload={handleFileUpload}
            file={file}
            isAnalyzing={isAnalyzing}
            uploadProgress={uploadProgress}
            onReanalyze={handleReanalyze}
            onClearFile={handleClearFile}
          />
        </div>
      )}

      {/* Error Display */}
      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-6 rounded-2xl p-4 bg-red-500/10 border border-red-500 text-red-200"
          >
            <div className="flex items-start space-x-3">
              <X className="w-5 h-5 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-medium mb-1">Error</p>
                <p className="text-sm">{error}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Analysis Results */}
      {analysisComplete && result ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          {/* Cover Letter Button */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6"
          >
            <motion.button
              onClick={handleGenerateCoverLetter}
              className="flex items-center space-x-2 px-6 py-3 rounded-xl bg-gradient-to-r from-neon-purple to-neon-pink text-white font-medium"
              whileHover={{ scale: 1.02, boxShadow: '0 0 30px rgba(168, 85, 247, 0.4)' }}
              whileTap={{ scale: 0.98 }}
            >
              <Sparkles className="w-5 h-5" />
              <span>Generate Cover Letter</span>
            </motion.button>
          </motion.div>

          {/* Results Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {/* Resume Overview */}
            {/* Resume Overview */}
            <div className="glass-strong rounded-2xl p-6 border border-white/10 hover:border-cyan-500/30 transition-all group">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-black text-white tracking-tight">Resume Overview</h2>
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400">
                  <User className="w-5 h-5" />
                </div>
              </div>

              <div className="space-y-4">
                <div className="p-3 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                  <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1">Active File</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2 min-w-0">
                      <FileText className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                      <p className="font-bold text-white text-sm truncate" title={result?.fileName || file?.name}>
                        {result?.fileName || file?.name || 'Unknown file'}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => navigate('/builder', { state: { parsedResume: analysisData?.parsedResume, extractedText } })}
                        className="p-1.5 rounded-lg bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 transition-colors"
                        title="Edit Full-Screen"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={handleViewResume}
                        className="p-1.5 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 transition-colors"
                        title="Open PDF"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3">
                  <div className="flex items-center space-x-3 p-3 rounded-xl bg-white/5 border border-white/5">
                    <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center flex-shrink-0">
                      <User className="w-4 h-4 text-blue-400" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[9px] font-bold text-gray-500 uppercase">Full Name</p>
                      <p className="font-bold text-white text-sm truncate">{result?.candidateName || parsed?.name || 'Not detected'}</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 p-3 rounded-xl bg-white/5 border border-white/5">
                    <div className="w-8 h-8 rounded-lg bg-purple-500/10 flex items-center justify-center flex-shrink-0">
                      <Mail className="w-4 h-4 text-purple-400" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[9px] font-bold text-gray-500 uppercase">Email Address</p>
                      {(result?.contactInfo?.email || parsed?.email) ? (
                        <a href={`mailto:${result?.contactInfo?.email || parsed?.email}`} className="font-bold text-white text-sm hover:text-cyan-400 transition-colors truncate block">
                          {result?.contactInfo?.email || parsed?.email}
                        </a>
                      ) : <p className="text-gray-500 text-sm font-bold">Not found</p>}
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 p-3 rounded-xl bg-white/5 border border-white/5">
                    <div className="w-8 h-8 rounded-lg bg-green-500/10 flex items-center justify-center flex-shrink-0">
                      <Smartphone className="w-4 h-4 text-green-400" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[9px] font-bold text-gray-500 uppercase">Phone Number</p>
                      <p className="font-bold text-white text-sm">{result?.contactInfo?.phone || parsed?.phone || 'Not found'}</p>
                    </div>
                  </div>

                  {(result?.contactInfo?.location || parsed?.location) && (
                    <div className="flex items-center space-x-3 p-3 rounded-xl bg-white/5 border border-white/5">
                      <div className="w-8 h-8 rounded-lg bg-orange-500/10 flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-4 h-4 text-orange-400" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[9px] font-bold text-gray-500 uppercase">Current Location</p>
                        <p className="font-bold text-white text-sm truncate">{result?.contactInfo?.location || parsed?.location}</p>
                      </div>
                    </div>
                  )}

                  <div className="flex gap-2 mt-2">
                    {(result?.contactInfo?.linkedin || parsed?.linkedin) && (
                      <a
                        href={result?.contactInfo?.linkedin || parsed?.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center space-x-2 py-2 rounded-lg bg-blue-600/10 hover:bg-blue-600/20 text-blue-400 border border-blue-600/20 transition-all text-xs font-bold"
                      >
                        <span>LinkedIn</span>
                        <ArrowRight className="w-3 h-3" />
                      </a>
                    )}
                    {(result?.contactInfo?.github || parsed?.github) && (
                      <a
                        href={result?.contactInfo?.github || parsed?.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center space-x-2 py-2 rounded-lg bg-gray-400/10 hover:bg-gray-400/20 text-gray-400 border border-white/10 transition-all text-xs font-bold"
                      >
                        <span>GitHub</span>
                        <ArrowRight className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Score Card */}
            <ScoreCard
              score={result?.matchScore}
              label={result?.scoreLabel || 'Awaiting Analysis'}
              breakdown={{
                keywordMatch: result?.keywordMatch || 0,
                clarityImpact: result?.clarityAndImpact || 0,
                formatting: result?.formatting || 0,
                atsCompatibility: result?.atsCompatibility || 0,
              }}
            />

            <div className="glass-strong rounded-2xl p-6 border border-white/10 hover:border-cyan-500/30 transition-all">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-black text-white tracking-tight">Academic History</h2>
                <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400">
                  <GraduationCap className="w-5 h-5" />
                </div>
              </div>

              <div className="space-y-4">
                {Array.isArray(result?.education) && result.education.length > 0 ? (
                  result.education.map((edu, index) => {
                    const isString = typeof edu === 'string';
                    return (
                      <div key={index} className="relative pl-6 pb-2 last:pb-0">
                        <div className="absolute left-0 top-1.5 w-1.5 h-1.5 rounded-full bg-purple-500 shadow-[0_0_8px_rgba(168,85,247,0.8)]"></div>
                        <div className="absolute left-[2.5px] top-3.5 bottom-0 w-[1px] bg-white/10 last:hidden"></div>

                        <p className="font-bold text-white text-sm leading-tight">{isString ? edu : (edu.institution || edu.school || edu.degree || '')}</p>
                        {!isString && (edu.degree || edu.institution) && (
                          <p className="text-purple-400 text-xs mt-1 font-medium">{edu.degree}</p>
                        )}
                        {!isString && edu.year && (
                          <p className="text-gray-500 text-[10px] font-black uppercase mt-1 tracking-wider">{edu.year}</p>
                        )}
                      </div>
                    );
                  })
                ) : Array.isArray(parsed?.education) && parsed.education.length > 0 ? (
                  parsed.education.map((edu, index) => {
                    const isString = typeof edu === 'string';
                    return (
                      <div key={index} className="relative pl-6 pb-2 last:pb-0">
                        <div className="absolute left-0 top-1.5 w-1.5 h-1.5 rounded-full bg-purple-500 shadow-[0_0_8px_rgba(168,85,247,0.8)]"></div>
                        <div className="absolute left-[2.5px] top-3.5 bottom-0 w-[1px] bg-white/10 last:hidden"></div>

                        <p className="font-bold text-white text-sm leading-tight">{isString ? edu : (edu.institution || edu.degree || '')}</p>
                        {!isString && edu.degree && (
                          <p className="text-purple-400 text-xs mt-1 font-medium">{edu.degree}</p>
                        )}
                        {!isString && edu.year && (
                          <p className="text-gray-500 text-[10px] font-black uppercase mt-1 tracking-wider">{edu.year}</p>
                        )}
                      </div>
                    );
                  })
                ) : (
                  <div className="text-center py-6">
                    <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-3">
                      <GraduationCap className="w-6 h-6 text-gray-600" />
                    </div>
                    <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">No education data</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Skills and Summary */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <SkillTags
              skillsFound={result?.skillsFound || []}
              missingSkills={result?.missingSkills || []}
              proTip={result?.proTip || 'Resume analysis will surface actionable suggestions after upload.'}
            />

            <div className="glass-strong rounded-2xl p-6 border border-white/10 hover:border-cyan-500/30 transition-all">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-xl font-black text-white tracking-tight">Professional Narrative</h2>
                <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-400">
                  <Briefcase className="w-5 h-5" />
                </div>
              </div>

              <div className="space-y-8 text-gray-300 text-sm">
                <div>
                  <div className="flex items-center space-x-2 mb-3">
                    <Sparkles className="w-3 h-3 text-cyan-400" />
                    <p className="text-gray-500 font-black uppercase tracking-[0.2em] text-[9px]">Executive Summary</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/5 italic leading-relaxed text-gray-300 relative overflow-hidden group">
                    <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-cyan-500 to-transparent opacity-50"></div>
                    <div className="whitespace-pre-wrap">{robustSummary}</div>
                  </div>
                </div>

                <div>
                  <div className="flex items-center space-x-2 mb-4">
                    <History className="w-3 h-3 text-orange-400" />
                    <p className="text-gray-500 font-black uppercase tracking-[0.2em] text-[9px]">Career Trajectory</p>
                  </div>

                  {Array.isArray(robustExperience) && robustExperience.length > 0 ? (
                    <div className="space-y-6">
                      {robustExperience.map((exp, index) => {
                        const isString = typeof exp === 'string';
                        return (
                          <div key={index} className="relative pl-8">
                            <div className="absolute left-0 top-0 w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center z-10">
                              <span className="text-[10px] font-black text-orange-400">{index + 1}</span>
                            </div>
                            <div className="absolute left-4 top-8 bottom-[-24px] w-[1px] bg-white/10 last:hidden"></div>

                            {isString ? (
                              <p className="text-gray-400 text-xs leading-relaxed whitespace-pre-wrap">{exp}</p>
                            ) : (
                              <>
                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-1 mb-2">
                                  <h4 className="font-black text-white text-base tracking-tight">{exp.role || exp.title || 'Role'}</h4>
                                  <span className="text-[10px] text-gray-500 font-black uppercase tracking-tighter bg-white/5 px-2 py-1 rounded-md">{exp.duration || exp.dates || 'Present'}</span>
                                </div>
                                {(exp.company || exp.organization) && (
                                  <p className="text-cyan-400 text-xs font-bold mb-3 flex items-center gap-2">
                                    <span className="w-1 h-1 rounded-full bg-cyan-500"></span>
                                    {exp.company || exp.organization}
                                  </p>
                                )}
                                {exp.description && (
                                  <p className="text-gray-400 text-xs leading-relaxed pl-3 border-l border-white/10 whitespace-pre-wrap">
                                    {exp.description}
                                  </p>
                                )}
                              </>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="p-8 rounded-2xl border border-dashed border-white/10 text-center">
                      <p className="text-gray-600 font-bold uppercase tracking-widest text-[10px]">No experience history identified</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* AI Suggestions */}
          <AISuggestions suggestions={result?.suggestions || []} />
        </motion.div>
      ) : (
        activeTab === 'analyze' && !isAnalyzing && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-strong rounded-3xl p-12 text-center border border-white/5 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 blur-[100px] -mr-32 -mt-32 rounded-full"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/10 blur-[100px] -ml-32 -mb-32 rounded-full"></div>

            <motion.div
              animate={{ y: [0, -12, 0], rotate: [0, 5, -5, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="mb-8 relative z-10"
            >
              <div className="w-28 h-28 mx-auto rounded-[2rem] bg-gradient-to-br from-cyan-400/20 to-blue-600/20 border border-white/10 flex items-center justify-center shadow-2xl">
                <FileText className="w-14 h-14 text-cyan-400" />
              </div>
            </motion.div>

            <h2 className="text-3xl font-black text-white mb-4 tracking-tight relative z-10">ORCHESTRATE YOUR CAREER</h2>
            <p className="text-gray-400 max-w-xl mx-auto mb-10 text-lg font-medium leading-relaxed relative z-10">
              Upload your professional credentials in PDF format. Our neural engine will dissect every byte to provide high-fidelity analytics and strategic insights.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto relative z-10">
              {[
                { icon: ShieldCheck, label: 'ATS OPTIMIZED', color: 'text-green-400' },
                { icon: Sparkles, label: 'AI POWERED', color: 'text-purple-400' },
                { icon: TrendingUp, label: 'MARKET READY', color: 'text-blue-400' }
              ].map((feature, i) => (
                <div key={i} className="bg-white/5 border border-white/5 rounded-2xl p-4 flex flex-col items-center gap-3">
                  <feature.icon className={`w-6 h-6 ${feature.color}`} />
                  <span className="text-[10px] font-black tracking-widest text-gray-500">{feature.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        )
      )}

      {/* New Feature Sections */}
      {activeTab === 'history' && (
        <ResumeHistory
          userId={user?.uid || 'anonymous'}
          onSelectVersion={(version) => {
            setAnalysisData(version);
            setExtractedText(version.extractedText);
            setAnalysisComplete(true);
            setActiveTab('analyze');
          }}
          currentAnalysis={analysisData}
        />
      )}

      {activeTab === 'export' && (
        <ExportReport
          analysisResult={analysisData}
          parsedResume={analysisData?.parsedResume}
          fileName={file?.name}
        />
      )}

      {activeTab === 'interview' && (
        <InterviewPrep
          extractedText={extractedText}
          parsedResume={analysisData?.parsedResume}
        />
      )}

      {activeTab === 'audit' && (
        analysisComplete && analysisData ? (
          <ResumeAuditPanel
            analysisData={analysisData}
            extractedText={extractedText}
          />
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-strong rounded-3xl p-12 text-center border border-white/5"
          >
            <ShieldCheck className="w-16 h-16 text-cyan-400/30 mx-auto mb-4" />
            <h2 className="text-2xl font-black text-white mb-3">Upload a Resume First</h2>
            <p className="text-gray-400">Go to the <strong className="text-cyan-400">Analyze</strong> tab, upload your resume PDF, then return here for the full ATS audit.</p>
          </motion.div>
        )
      )}

      {activeTab === 'compare' && (
        <ResumeComparison />
      )}

      {activeTab === 'builder' && (
        <ResumeBuilder
          parsedResume={analysisData?.parsedResume}
          extractedText={extractedText}
        />
      )}

      {activeTab === 'jobs' && (
        <div className="space-y-6">
          {analysisData?.skillsFound ? (() => {
            const recs = getRecommendations(
              analysisData.skillsFound,
              analysisData.missingSkills,
              analysisData.experience,
              analysisData.education
            );

            const ICON_MAP = { Monitor, Server, Layers, BarChart3, Cloud, Smartphone, Shield, Database, CheckCircle, Palette, TrendingUp, Award, Briefcase };
            const CategoryIcon = ICON_MAP[recs.categoryIcon] || Briefcase;

            const COLOR_MAP = {
              cyan: { bg: 'from-cyan-400/20 to-cyan-600/20', text: 'text-cyan-400', border: 'border-cyan-500/30', badge: 'bg-cyan-400/10 text-cyan-400', pill: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20' },
              purple: { bg: 'from-purple-400/20 to-purple-600/20', text: 'text-purple-400', border: 'border-purple-500/30', badge: 'bg-purple-400/10 text-purple-400', pill: 'bg-purple-500/10 text-purple-400 border-purple-500/20' },
              blue: { bg: 'from-blue-400/20 to-blue-600/20', text: 'text-blue-400', border: 'border-blue-500/30', badge: 'bg-blue-400/10 text-blue-400', pill: 'bg-blue-500/10 text-blue-400 border-blue-500/20' },
              green: { bg: 'from-green-400/20 to-green-600/20', text: 'text-green-400', border: 'border-green-500/30', badge: 'bg-green-400/10 text-green-400', pill: 'bg-green-500/10 text-green-400 border-green-500/20' },
              orange: { bg: 'from-orange-400/20 to-orange-600/20', text: 'text-orange-400', border: 'border-orange-500/30', badge: 'bg-orange-400/10 text-orange-400', pill: 'bg-orange-500/10 text-orange-400 border-orange-500/20' },
              pink: { bg: 'from-pink-400/20 to-pink-600/20', text: 'text-pink-400', border: 'border-pink-500/30', badge: 'bg-pink-400/10 text-pink-400', pill: 'bg-pink-500/10 text-pink-400 border-pink-500/20' },
              red: { bg: 'from-red-400/20 to-red-600/20', text: 'text-red-400', border: 'border-red-500/30', badge: 'bg-red-400/10 text-red-400', pill: 'bg-red-500/10 text-red-400 border-red-500/20' },
              yellow: { bg: 'from-yellow-400/20 to-yellow-600/20', text: 'text-yellow-400', border: 'border-yellow-500/30', badge: 'bg-yellow-400/10 text-yellow-400', pill: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20' },
              teal: { bg: 'from-teal-400/20 to-teal-600/20', text: 'text-teal-400', border: 'border-teal-500/30', badge: 'bg-teal-400/10 text-teal-400', pill: 'bg-teal-500/10 text-teal-400 border-teal-500/20' },
              violet: { bg: 'from-violet-400/20 to-violet-600/20', text: 'text-violet-400', border: 'border-violet-500/30', badge: 'bg-violet-400/10 text-violet-400', pill: 'bg-violet-500/10 text-violet-400 border-violet-500/20' },
            };
            const colors = COLOR_MAP[recs.categoryColor] || COLOR_MAP.cyan;

            return (
              <>
                {/* Category Header */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="glass-strong rounded-3xl p-8 border border-white/10 relative overflow-hidden group"
                >
                  <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${colors.bg} blur-3xl opacity-20`}></div>
                  <div className="flex flex-col md:flex-row items-center md:items-start gap-8 relative z-10">
                    <div className={`w-24 h-24 rounded-[2rem] bg-gradient-to-br ${colors.bg} flex items-center justify-center flex-shrink-0 shadow-2xl border border-white/10 group-hover:scale-105 transition-transform duration-500`}>
                      <CategoryIcon className={`w-12 h-12 ${colors.text}`} />
                    </div>
                    <div className="text-center md:text-left flex-1">
                      <div className="flex flex-col md:flex-row items-center gap-4 mb-3">
                        <h2 className="text-3xl font-black text-white tracking-tight">Strategic Matches</h2>
                        <span className={`px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${colors.badge} border ${colors.border}`}>
                          {recs.category}
                        </span>
                      </div>
                      <p className="text-gray-400 max-w-2xl text-lg font-medium leading-relaxed">
                        Based on your <span className="text-white font-bold">{recs.totalSkillsMatched}</span> core competencies and <span className="text-white font-bold">{recs.experienceCount}</span> professional chapters,
                        we've identified high-probability vectors in <span className={`font-black ${colors.text}`}>{recs.category}</span>.
                      </p>
                    </div>
                  </div>
                </motion.div>

                {/* Recommended Roles */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="glass-strong rounded-3xl p-8 border border-white/10"
                >
                  <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 flex items-center justify-center border border-cyan-500/20">
                        <Target className="w-6 h-6 text-cyan-400" />
                      </div>
                      <div>
                        <h3 className="text-xl font-black text-white tracking-tight">Priority Roles</h3>
                        <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Optimized for your profile</p>
                      </div>
                    </div>
                    <div className="hidden sm:flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                      <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Live Analysis</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {recs.roles.map((role, i) => {
                      const matchColor = role.matchPercentage >= 90 ? 'text-green-400 bg-green-400/10 border-green-500/30'
                        : role.matchPercentage >= 75 ? 'text-cyan-400 bg-cyan-400/10 border-cyan-500/30'
                          : role.matchPercentage >= 60 ? 'text-yellow-400 bg-yellow-400/10 border-yellow-500/30'
                            : 'text-pink-400 bg-pink-400/10 border-pink-500/30';

                      return (
                        <motion.div
                          key={role.title}
                          initial={{ opacity: 0, y: 15 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.15 + i * 0.08 }}
                          whileHover={{ y: -6, scale: 1.02, transition: { duration: 0.2 } }}
                          className="bg-white/5 border border-white/5 rounded-2xl p-6 hover:border-cyan-500/30 transition-all group relative overflow-hidden"
                        >
                          <div className={`absolute top-0 left-0 w-1 h-full bg-gradient-to-b ${role.matchPercentage >= 75 ? 'from-cyan-500' : 'from-purple-500'} to-transparent opacity-30`}></div>
                          <div className="flex items-start justify-between mb-4">
                            <h4 className="font-black text-white group-hover:text-cyan-400 transition-colors text-base tracking-tight leading-tight">{role.title}</h4>
                            <div className={`px-2 py-1 rounded-lg text-[10px] font-black border ${matchColor}`}>
                              {role.matchPercentage}%
                            </div>
                          </div>
                          <p className="text-xs text-gray-400 mb-6 leading-relaxed line-clamp-3 font-medium">{role.description}</p>
                          <div className="flex items-center justify-between mt-auto">
                            <div className="flex items-center text-[10px] font-black text-gray-500 uppercase tracking-widest">
                              <DollarSign className="w-3 h-3 mr-1 text-green-400" />
                              <span>{role.salary}</span>
                            </div>
                            <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-cyan-500/20 transition-colors">
                              <ArrowRight className="w-4 h-4 text-gray-500 group-hover:text-cyan-400" />
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Skills to Learn */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="glass-strong rounded-3xl p-8 border border-white/10 relative overflow-hidden group"
                  >
                    <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 blur-3xl opacity-20"></div>
                    <div className="flex items-center justify-between mb-8 relative z-10">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 rounded-2xl bg-purple-500/10 flex items-center justify-center border border-purple-500/20">
                          <TrendingUp className="w-6 h-6 text-purple-400" />
                        </div>
                        <div>
                          <h3 className="text-xl font-black text-white tracking-tight">Growth Vectors</h3>
                          <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">High-impact competencies</p>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4 relative z-10">
                      {recs.skillsToLearn.map((skill, i) => (
                        <motion.div
                          key={skill.name}
                          initial={{ opacity: 0, x: -15 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.25 + i * 0.06 }}
                          className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-purple-500/30 transition-all group/item"
                        >
                          <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center flex-shrink-0 group-hover/item:scale-110 transition-transform">
                            <BookOpen className="w-5 h-5 text-purple-400" />
                          </div>
                          <div>
                            <h4 className="font-black text-white text-sm group-hover/item:text-purple-400 transition-colors uppercase tracking-tight">{skill.name}</h4>
                            <p className="text-xs text-gray-500 mt-1 leading-relaxed font-medium">{skill.reason}</p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>

                  {/* Certifications */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="glass-strong rounded-3xl p-8 border border-white/10 relative overflow-hidden group"
                  >
                    <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-500/5 blur-3xl opacity-20"></div>
                    <div className="flex items-center justify-between mb-8 relative z-10">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 rounded-2xl bg-yellow-500/10 flex items-center justify-center border border-yellow-500/20">
                          <Award className="w-6 h-6 text-yellow-400" />
                        </div>
                        <div>
                          <h3 className="text-xl font-black text-white tracking-tight">Credentials</h3>
                          <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Market validation</p>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4 relative z-10">
                      {recs.certifications.map((cert, i) => (
                        <motion.div
                          key={cert.name}
                          initial={{ opacity: 0, x: -15 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.35 + i * 0.06 }}
                          className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-yellow-500/30 transition-all group/item"
                        >
                          <div className="w-10 h-10 rounded-xl bg-yellow-500/10 flex items-center justify-center flex-shrink-0 group-hover/item:scale-110 transition-transform">
                            <GraduationCap className="w-5 h-5 text-yellow-400" />
                          </div>
                          <div>
                            <h4 className="font-black text-white text-sm group-hover/item:text-yellow-400 transition-colors uppercase tracking-tight">{cert.name}</h4>
                            <p className="text-xs text-gray-500 mt-1 leading-relaxed font-black uppercase tracking-widest">{cert.provider}</p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                </div>

                {/* Career Tips */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="glass-strong rounded-3xl p-8 border border-white/10 relative overflow-hidden"
                >
                  <div className="absolute bottom-0 right-0 w-64 h-64 bg-green-500/5 blur-3xl opacity-20"></div>
                  <div className="flex items-center space-x-4 mb-8 relative z-10">
                    <div className="w-12 h-12 rounded-2xl bg-green-500/10 flex items-center justify-center border border-green-500/20">
                      <Lightbulb className="w-6 h-6 text-green-400" />
                    </div>
                    <div>
                      <h3 className="text-xl font-black text-white tracking-tight">Strategic Intelligence</h3>
                      <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Expert directive for {recs.category}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
                    {recs.careerTips.map((tip, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.45 + i * 0.06 }}
                        className="flex items-start gap-4 p-5 rounded-2xl bg-white/5 border border-white/5 hover:border-green-500/30 transition-all group/tip"
                      >
                        <div className="w-8 h-8 rounded-full bg-green-500/10 flex items-center justify-center flex-shrink-0 mt-0.5 border border-green-500/20 group-hover/tip:rotate-12 transition-transform">
                          <Star className="w-4 h-4 text-green-400" />
                        </div>
                        <p className="text-sm text-gray-300 leading-relaxed font-medium">{tip}</p>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </>
            );
          })() : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass-strong rounded-3xl p-12 text-center border border-white/5 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 blur-[100px] -mr-32 -mt-32 rounded-full"></div>
              <div className="w-24 h-24 mx-auto rounded-[2rem] bg-gradient-to-br from-cyan-400/20 to-blue-600/20 flex items-center justify-center mb-8 shadow-2xl border border-white/10">
                <Briefcase className="w-12 h-12 text-cyan-400" />
              </div>
              <h2 className="text-3xl font-black text-white mb-4 tracking-tight">MARKET INTELLIGENCE</h2>
              <p className="text-gray-400 max-w-lg mx-auto text-lg font-medium leading-relaxed">
                Analysis required. Provide your professional credentials to unlock personalized career vectors, skill acquisition pathways, and strategic credentials.
              </p>
            </motion.div>
          )}
        </div>
      )}

      {activeTab === 'cover-letter' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-strong rounded-3xl p-10 border border-white/10 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 blur-[100px] -mr-32 -mt-32 rounded-full"></div>
          <div className="flex items-center space-x-6 mb-12 relative z-10">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-neon-purple to-neon-pink flex items-center justify-center shadow-2xl border border-white/10">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
            <div>
              <h2 className="text-3xl font-black text-white tracking-tight">AI PROJECTION</h2>
              <p className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Neural Letter Synthesis</p>
            </div>
          </div>

          {!coverLetterData ? (
            <div className="max-w-3xl space-y-8 relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <label className="block text-xs font-black text-gray-500 uppercase tracking-widest mb-4 ml-1">Target Role</label>
                  <div className="relative group">
                    <div className="absolute inset-0 bg-cyan-500/20 rounded-2xl blur-lg opacity-0 group-focus-within:opacity-100 transition-opacity"></div>
                    <input
                      type="text"
                      value={coverLetterForm.position}
                      onChange={(e) => setCoverLetterForm({ ...coverLetterForm, position: e.target.value })}
                      placeholder="e.g., Lead Architect"
                      className="w-full px-6 py-5 rounded-2xl bg-white/5 border border-white/10 text-white focus:border-cyan-500/50 outline-none relative z-10 transition-all text-lg font-medium placeholder:text-gray-600"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-black text-gray-500 uppercase tracking-widest mb-4 ml-1">Organization</label>
                  <div className="relative group">
                    <div className="absolute inset-0 bg-purple-500/20 rounded-2xl blur-lg opacity-0 group-focus-within:opacity-100 transition-opacity"></div>
                    <input
                      type="text"
                      value={coverLetterForm.company}
                      onChange={(e) => setCoverLetterForm({ ...coverLetterForm, company: e.target.value })}
                      placeholder="e.g., SpaceX"
                      className="w-full px-6 py-5 rounded-2xl bg-white/5 border border-white/10 text-white focus:border-cyan-500/50 outline-none relative z-10 transition-all text-lg font-medium placeholder:text-gray-600"
                    />
                  </div>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.01, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={submitCoverLetterGeneration}
                disabled={coverLetterLoading || !coverLetterForm.position}
                className="w-full py-6 rounded-2xl bg-white text-black font-black text-xl hover:shadow-[0_20px_50px_rgba(255,255,255,0.2)] transition-all disabled:opacity-50 relative z-10"
              >
                {coverLetterLoading ? 'SYNTHESIZING...' : 'GENERATE MASTERPIECE'}
              </motion.button>
            </div>
          ) : (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-6 duration-700 relative z-10">
              <div className="bg-black/40 border border-white/5 rounded-3xl p-10 font-mono text-sm text-gray-300 whitespace-pre-wrap leading-relaxed shadow-[inset_0_2px_20px_rgba(0,0,0,0.5)] max-h-[600px] overflow-y-auto custom-scrollbar">
                {coverLetterData.content}
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleDownloadCoverLetter}
                  className="flex-1 py-5 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-600 text-white font-black text-lg flex items-center justify-center gap-3 shadow-xl"
                >
                  <Download className="w-6 h-6" /> ARCHIVE AS PDF
                </motion.button>
                <button
                  onClick={() => setCoverLetterData(null)}
                  className="px-10 py-5 rounded-2xl border border-white/10 text-white font-black text-lg hover:bg-white/5 transition-colors tracking-tight"
                >
                  NEW SESSION
                </button>
              </div>
            </div>
          )}
        </motion.div>
      )}
    </div>
  );
};

export default Dashboard;

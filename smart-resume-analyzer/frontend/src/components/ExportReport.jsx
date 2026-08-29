import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Download, FileText, CheckCircle, XCircle, Loader2 
} from 'lucide-react';

const ExportReport = ({ analysisResult, parsedResume, fileName }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const handleExport = async () => {
    try {
      setLoading(true);
      setError(null);
      setSuccess(false);

      const response = await fetch('/api/export-report', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          analysisResult,
          parsedResume,
          fileName,
        }),
      });

      const data = await response.json();

      if (data.success) {
        // Create a blob from the HTML
        const blob = new Blob([data.reportHtml], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        
        // Create a temporary link and trigger download
        const link = document.createElement('a');
        link.href = url;
        link.download = `resume-analysis-report-${Date.now()}.html`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);

        setSuccess(true);
        setTimeout(() => setSuccess(false), 3000);
      } else {
        setError('Failed to generate report');
      }
    } catch (err) {
      setError('Failed to connect to server');
      console.error('Export error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleExportPDF = async () => {
    try {
      setLoading(true);
      setError(null);
      setSuccess(false);

      const response = await fetch('/api/export-report', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          analysisResult,
          parsedResume,
          fileName,
        }),
      });

      const data = await response.json();

      if (data.success) {
        // Create a new window with the report
        const printWindow = window.open('', '_blank');
        printWindow.document.write(data.reportHtml);
        printWindow.document.close();
        
        // Wait for the content to load, then trigger print
        setTimeout(() => {
          printWindow.print();
        }, 500);

        setSuccess(true);
        setTimeout(() => setSuccess(false), 3000);
      } else {
        setError('Failed to generate report');
      }
    } catch (err) {
      setError('Failed to connect to server');
      console.error('Export PDF error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700">
      <div className="flex items-center gap-3 mb-6">
        <FileText className="w-6 h-6 text-blue-400" />
        <h2 className="text-xl font-bold text-white">Export Analysis Report</h2>
      </div>

      <div className="space-y-4">
        <div className="bg-slate-700/50 rounded-xl p-4">
          <h3 className="font-semibold text-white mb-2">Report Contents</h3>
          <ul className="space-y-2 text-sm text-slate-300">
            <li className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-400" />
              Overall ATS Score
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-400" />
              Performance Metrics (Keyword Match, Clarity, Formatting, ATS Compatibility)
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-400" />
              Skills Found & Missing Skills
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-400" />
              AI-Powered Suggestions
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-400" />
              Pro Tips for Improvement
            </li>
          </ul>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleExport}
            disabled={loading || !analysisResult}
            className="flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-600 disabled:bg-slate-600 disabled:cursor-not-allowed text-white py-3 px-4 rounded-xl transition-all font-medium"
          >
            {loading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <Download className="w-5 h-5" />
            )}
            Download HTML
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleExportPDF}
            disabled={loading || !analysisResult}
            className="flex items-center justify-center gap-2 bg-purple-500 hover:bg-purple-600 disabled:bg-slate-600 disabled:cursor-not-allowed text-white py-3 px-4 rounded-xl transition-all font-medium"
          >
            {loading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <FileText className="w-5 h-5" />
            )}
            Export as PDF
          </motion.button>
        </div>

        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2 bg-red-500/20 border border-red-500/50 text-red-300 p-3 rounded-lg"
          >
            <XCircle className="w-5 h-5" />
            <span>{error}</span>
          </motion.div>
        )}

        {success && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2 bg-green-500/20 border border-green-500/50 text-green-300 p-3 rounded-lg"
          >
            <CheckCircle className="w-5 h-5" />
            <span>Report exported successfully!</span>
          </motion.div>
        )}

        {!analysisResult && (
          <div className="text-center py-4 text-slate-400 text-sm">
            Analyze a resume first to generate a report
          </div>
        )}
      </div>
    </div>
  );
};

export default ExportReport;

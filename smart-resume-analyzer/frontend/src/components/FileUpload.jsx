import React, { useCallback, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDropzone } from 'react-dropzone';
import {
  Upload,
  FileText,
  X,
  RefreshCw,
  CheckCircle2,
  Loader2
} from 'lucide-react';
import logo from '../assets/logo.png';

const FileUpload = ({ onFileUpload, file, isAnalyzing, onReanalyze, onClearFile, uploadProgress = 0 }) => {
  const onDrop = useCallback((acceptedFiles) => {
    const file = acceptedFiles[0];
    if (file) {
      onFileUpload(file);
    }
  }, [onFileUpload]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
    },
    maxFiles: 1,
    multiple: false,
  });

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass rounded-2xl p-6"
    >
      <AnimatePresence mode="wait">
        {!file ? (
          <motion.div
            key="dropzone"
            {...getRootProps()}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className={`
              border-2 border-dashed rounded-xl p-8 text-center cursor-pointer
              transition-all duration-300
              ${isDragActive
                ? 'border-neon-blue bg-neon-blue/10'
                : 'border-white/20 hover:border-white/40 hover:bg-white/5'
              }
            `}
          >
            <input {...getInputProps()} />

            <motion.div
              animate={isDragActive ? { scale: 1.1 } : { scale: 1 }}
              className="mb-4"
            >
              <div className={`
                w-20 h-20 mx-auto rounded-3xl flex items-center justify-center p-4 relative group-hover:scale-110 transition-transform
                ${isDragActive ? 'bg-neon-blue/20 shadow-[0_0_20px_rgba(0,212,255,0.3)]' : 'bg-white/5'}
              `}>
                <img src={logo} alt="Logo" className="w-full h-full object-contain absolute opacity-20" />
                <Upload className={`
                  w-10 h-10 transition-colors relative z-10
                  ${isDragActive ? 'text-neon-blue' : 'text-gray-400'}
                `} />
              </div>
            </motion.div>

            <p className="text-lg font-medium text-white mb-2">
              {isDragActive ? 'Drop your resume here' : 'Upload your resume'}
            </p>
            <p className="text-sm text-gray-400 mb-4">
              Drag and drop your PDF resume, or click to browse
            </p>
            <div className="flex justify-center space-x-2">
              <span className="px-3 py-1 rounded-full bg-white/5 text-gray-400 text-xs">PDF</span>
              <span className="px-3 py-1 rounded-full bg-white/5 text-gray-400 text-xs">Max 10MB</span>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="file-info"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="glass-strong rounded-xl p-4"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-xl bg-neon-blue/20 flex items-center justify-center">
                  <FileText className="w-6 h-6 text-neon-blue" />
                </div>
                <div>
                  <p className="font-medium text-white truncate max-w-[200px] sm:max-w-[300px]">
                    {file.name}
                  </p>
                  <div className="flex items-center space-x-2 text-sm text-gray-400">
                    <span>{formatFileSize(file.size)}</span>
                    <span>•</span>
                    <span>{new Date().toLocaleDateString()}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                {!isAnalyzing ? (
                  <>
                    <motion.button
                      onClick={onReanalyze}
                      className="p-2 rounded-lg hover:bg-white/5 text-gray-400 hover:text-neon-blue"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      title="Re-analyze"
                    >
                      <RefreshCw className="w-5 h-5" />
                    </motion.button>
                    <motion.button
                      onClick={onClearFile}
                      className="p-2 rounded-lg hover:bg-white/5 text-gray-400 hover:text-red-400"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      title="Upload new file"
                    >
                      <X className="w-5 h-5" />
                    </motion.button>
                    <div className="w-8 h-8 rounded-full bg-neon-green/20 flex items-center justify-center">
                      <CheckCircle2 className="w-5 h-5 text-neon-green" />
                    </div>
                  </>
                ) : (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  >
                    <Loader2 className="w-5 h-5 text-neon-blue" />
                  </motion.div>
                )}
              </div>
            </div>

            {isAnalyzing && (
              <div className="mt-4">
                <div className="flex justify-between text-sm text-gray-400 mb-2">
                  <span>Analyzing resume...</span>
                  <span>{uploadProgress}%</span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-neon-blue to-neon-purple rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${uploadProgress}%` }}
                  />
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default FileUpload;

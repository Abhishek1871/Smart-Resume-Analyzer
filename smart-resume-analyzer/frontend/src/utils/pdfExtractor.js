/**
 * PDF Text Extraction Utility using bundled PDF.js (no CDN dependency)
 */

import * as pdfjsLib from 'pdfjs-dist/build/pdf';
import pdfjsWorker from 'pdfjs-dist/build/pdf.worker.min.js?url';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfjsWorker;

let pdfJsReady = false;

export const loadPdfJs = async () => {
  if (typeof window === 'undefined') {
    throw new Error('PDF.js can only be loaded in the browser');
  }
  pdfJsReady = true;
  return pdfjsLib;
};

/**
 * Extract text from a PDF file
 */
export const extractTextFromPDF = async (pdfSource, options = {}) => {
  const { onProgress = () => {}, maxPages = null } = options;

  try {
    await loadPdfJs();

    let arrayBuffer;
    if (pdfSource instanceof File) {
      arrayBuffer = await pdfSource.arrayBuffer();
    } else if (pdfSource instanceof ArrayBuffer) {
      arrayBuffer = pdfSource;
    } else {
      throw new Error('Invalid PDF source. Expected File or ArrayBuffer.');
    }

    const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
    const pdf = await loadingTask.promise;

    const pageCount = pdf.numPages;
    const pagesToProcess = maxPages ? Math.min(maxPages, pageCount) : pageCount;

    console.log(`PDF loaded: ${pageCount} pages, processing ${pagesToProcess} pages`);

    let fullText = '';
    const pageTexts = [];

    for (let pageNum = 1; pageNum <= pagesToProcess; pageNum++) {
      try {
        const page = await pdf.getPage(pageNum);
        const textContent = await page.getTextContent();

        let pageTextStr = '';
        let lastY = null;

        for (const item of textContent.items) {
          const str = item.str.trim();
          if (!str) continue;

          const currentY = item.transform[5];

          if (lastY !== null && Math.abs(currentY - lastY) > 4) {
            pageTextStr += '\n';
          } else if (lastY !== null) {
            pageTextStr += ' ';
          }

          pageTextStr += str;
          lastY = currentY;
        }

        const pageText = pageTextStr.replace(/[ \t]+/g, ' ').trim();

        pageTexts.push({ pageNumber: pageNum, text: pageText });
        fullText += pageText + '\n\n';
        onProgress(pageNum, pagesToProcess);
        page.cleanup();
      } catch (pageError) {
        console.error(`Error extracting text from page ${pageNum}:`, pageError);
        pageTexts.push({ pageNumber: pageNum, text: '', error: pageError.message });
      }
    }

    pdf.destroy();

    const cleanedText = fullText.trim();

    if (!cleanedText || cleanedText.length < 10) {
      throw new Error(
        'Could not extract readable text from this PDF. ' +
        'Please ensure it is a text-based PDF (not a scanned image).'
      );
    }

    console.log(`Extracted ${cleanedText.length} characters from PDF`);

    return {
      text: cleanedText,
      pageCount,
      pagesProcessed: pagesToProcess,
      pageTexts,
      metadata: {
        totalPages: pageCount,
        processedPages: pagesToProcess,
        characterCount: cleanedText.length,
        wordCount: cleanedText.split(/\s+/).length
      }
    };
  } catch (error) {
    console.error('extractTextFromPDF error:', error);

    if (error.message.includes('Invalid PDF')) {
      throw new Error('The file appears to be corrupted or is not a valid PDF.');
    }
    if (error.message.includes('password')) {
      throw new Error('This PDF is password protected. Please remove the password and try again.');
    }

    throw error;
  }
};

export const extractTextQuick = async (file, maxPages = 3) => {
  const result = await extractTextFromPDF(file, { maxPages });
  return result.text;
};

/**
 * Validate if a file is a valid PDF (fast — no network calls)
 */
export const validatePDF = async (file) => {
  try {
    const isPdfMime = file.type === 'application/pdf';
    const isPdfExtension = file.name?.toLowerCase().endsWith('.pdf');
    if (!isPdfMime && !isPdfExtension) {
      return { valid: false, error: 'File must be a PDF' };
    }

    if (file.size > 10 * 1024 * 1024) {
      return { valid: false, error: 'File size exceeds 10MB limit' };
    }

    if (file.size === 0) {
      return { valid: false, error: 'File is empty' };
    }

    const headerSlice = file.slice(0, 5);
    const headerBuffer = await headerSlice.arrayBuffer();
    const headerStr = String.fromCharCode(...new Uint8Array(headerBuffer));
    if (!headerStr.startsWith('%PDF-')) {
      return { valid: false, error: 'File is not a valid PDF' };
    }

    return { valid: true };
  } catch (error) {
    return { valid: false, error: error.message };
  }
};

export const isResumePDF = (text, fileName = '') => {
  if (!text || typeof text !== 'string' || text.length < 50) {
    return { isResume: false, score: 0, reason: 'The PDF contains no readable text.' };
  }

  const lower = text.toLowerCase();
  const fileNameLower = (fileName || '').toLowerCase();

  const negativeTerms = [
    'table of contents', 'list of figures', 'list of tables',
    'chapter 1', 'chapter 2', 'chapter 3', 'chapter 4', 'chapter 5',
    'literature review', 'related work', 'bibliography',
    'submitted in partial fulfillment', 'in partial fulfillment of the requirements',
    'a project report submitted', 'a thesis submitted', 'dissertation',
    'under the guidance of', 'under the supervision of', 'guided by', 'supervised by',
    'acknowledgements', 'acknowledgments',
    'figure 1.', 'figure 2.', 'fig. 1', 'fig. 2', 'table 1.', 'table 2.',
    'appendix a', 'appendix b', 'appendix c',
    'invoice number', 'invoice #', 'bill to', 'ship to',
    'amount due', 'total amount', 'subtotal', 'purchase order',
    'terms and conditions', 'privacy policy', 'terms of service',
    'hereby agrees', 'whereas,', 'the parties agree', 'indemnify',
    'user manual', 'installation guide', 'quick start guide',
    'troubleshooting', 'frequently asked questions',
  ];

  const negativeFileNameTerms = [
    'report', 'project', 'thesis', 'dissertation', 'assignment',
    'invoice', 'receipt', 'statement', 'manual', 'guide', 'chapter',
    'notes', 'syllabus', 'brochure', 'proposal', 'presentation',
    'minutes', 'agenda', 'certificate', 'handbook', 'policy',
  ];

  let negativeHits = 0;
  for (const term of negativeTerms) {
    if (lower.includes(term)) negativeHits++;
  }
  for (const fn of negativeFileNameTerms) {
    if (fileNameLower.includes(fn)) negativeHits += 2;
  }

  if (negativeHits >= 3) {
    return {
      isResume: false,
      score: -negativeHits,
      reason: 'This appears to be an academic report, project document, invoice, or other non-resume file — not a resume.'
    };
  }

  const lines = text.split(/\n/).map(l => l.trim()).filter(l => l.length > 0);

  const categories = {
    experience: [
      'experience', 'work experience', 'professional experience',
      'employment', 'employment history', 'career history', 'work history',
      'internship', 'internships',
    ],
    education: [
      'education', 'academic', 'qualifications', 'academic background',
      'educational background', 'academic qualifications',
    ],
    skills: [
      'skills', 'technical skills', 'core competencies',
      'areas of expertise', 'key skills', 'competencies', 'expertise',
      'technical expertise',
    ],
    summary: [
      'summary', 'professional summary', 'career objective', 'objective',
      'profile', 'about me', 'career profile',
    ],
    achievements: [
      'achievements', 'accomplishments', 'awards', 'certifications',
      'certificates', 'licenses',
    ],
    other: [
      'references', 'hobbies', 'interests', 'languages',
      'volunteering', 'publications', 'projects',
    ],
  };

  const matchedCategories = new Set();

  for (const line of lines) {
    const ll = line.toLowerCase().replace(/[:.\-–—|]+$/, '').trim();
    if (ll.length > 0 && ll.length <= 55 && !ll.startsWith('•') && !ll.startsWith('-') && !ll.startsWith('*')) {
      for (const [cat, keywords] of Object.entries(categories)) {
        for (const kw of keywords) {
          if (ll === kw || ll.startsWith(kw + ' ') || ll.startsWith(kw + ':') || ll === kw + 's') {
            matchedCategories.add(cat);
            break;
          }
        }
      }
    }
  }

  const categoryCount = matchedCategories.size;

  const dateRangePattern = /(?:(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?\s*)?(?:19|20)\d{2}\s*(?:–|—|-|to)\s*(?:(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?\s*)?(?:(?:19|20)\d{2}|present|current|now)/gi;
  const dateRangeCount = (text.match(dateRangePattern) || []).length;
  const hasEmploymentDates = dateRangeCount >= 1;

  const hasEmail = /[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}/.test(text);
  const hasPhone = /(?:\+?\d[\s\-]?){9,14}/.test(text);
  const hasLinkedIn = /linkedin\.com\//i.test(text);
  const hasGitHub = /github\.com\//i.test(text);

  let score = 0;
  score += categoryCount * 5;
  score += hasEmploymentDates ? 6 : 0;
  score += hasEmail ? 4 : 0;
  score += hasPhone ? 3 : 0;
  score += hasLinkedIn ? 2 : 0;
  score += hasGitHub ? 2 : 0;
  score -= negativeHits * 3;

  const hasCoreCategory =
    matchedCategories.has('experience') ||
    matchedCategories.has('education') ||
    matchedCategories.has('skills');

  const hasMinCategories = categoryCount >= 2;
  const hasContactOrDates = hasEmail || hasPhone || hasEmploymentDates;

  const isResume =
    score >= 10 &&
    hasCoreCategory &&
    hasMinCategories &&
    hasContactOrDates &&
    negativeHits < 3;

  let reason = '';
  if (!isResume) {
    if (negativeHits >= 2) {
      reason = 'This appears to be an academic report, project document, or other non-resume file. Please upload your personal resume.';
    } else if (!hasCoreCategory) {
      reason = 'No core resume sections found. A resume must include Experience, Education, or Skills headings.';
    } else if (!hasMinCategories) {
      reason = 'Too few resume sections detected. A resume should have multiple sections like Experience, Education, and Skills.';
    } else if (!hasContactOrDates) {
      reason = 'No contact information or employment dates found. Please upload a resume with your personal details.';
    } else {
      reason = 'This document does not appear to be a resume. Please upload your personal resume PDF.';
    }
  }

  return { isResume, score, reason };
};

export const getPDFMetadata = async (file) => {
  try {
    await loadPdfJs();
    const arrayBuffer = await file.arrayBuffer();
    const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
    const pdf = await loadingTask.promise;
    const metadata = await pdf.getMetadata();

    return {
      pageCount: pdf.numPages,
      title: metadata?.info?.Title || null,
      author: metadata?.info?.Author || null,
      subject: metadata?.info?.Subject || null,
      creator: metadata?.info?.Creator || null,
      creationDate: metadata?.info?.CreationDate || null,
      modificationDate: metadata?.info?.ModDate || null
    };
  } catch (error) {
    console.error('getPDFMetadata error:', error);
    return { pageCount: null, error: error.message };
  }
};

export default {
  loadPdfJs,
  extractTextFromPDF,
  extractTextQuick,
  validatePDF,
  isResumePDF,
  getPDFMetadata
};

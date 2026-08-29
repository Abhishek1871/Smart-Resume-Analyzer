import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import multer from 'multer';
import * as pdfjs from 'pdfjs-dist/legacy/build/pdf.mjs';
import mammoth from 'mammoth';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import Anthropic from '@anthropic-ai/sdk';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = path.join(__dirname, '../uploads');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + '-' + file.originalname);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
  fileFilter: (req, file, cb) => {
    const allowedMimes = [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    ];
    if (allowedMimes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type. Only PDF and Word documents are allowed.'));
    }
  },
});

// Initialize Anthropic client
const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY || 'your-api-key',
});

// In-memory storage for demo (replace with Firestore in production)
const analyses = new Map();

// Helper functions to extract text from uploaded resumes
async function extractTextFromPDF(filePath) {
  try {
    const loadingTask = pdfjs.getDocument(filePath);
    const pdfDocument = await loadingTask.promise;
    let textContent = '';

    // Memory monitoring
    const maxMemoryMB = 500; // Maximum memory usage in MB
    const checkInterval = 10; // Check memory every 10 pages

    // Process pages in chunks for better memory management
    const chunkSize = 5;
    for (let i = 1; i <= pdfDocument.numPages; i += chunkSize) {
      const endPage = Math.min(i + chunkSize - 1, pdfDocument.numPages);
      const pagePromises = [];

      for (let j = i; j <= endPage; j++) {
        pagePromises.push(
          pdfDocument.getPage(j).then(page => page.getTextContent())
        );
      }

      const pageTexts = await Promise.all(pagePromises);
      for (const text of pageTexts) {
        textContent += text.items.map(item => item.str).join(' ') + '\n';
      }

      // Check memory usage periodically
      if (i % checkInterval === 0) {
        const memoryUsage = process.memoryUsage();
        const memoryMB = memoryUsage.heapUsed / 1024 / 1024;

        if (memoryMB > maxMemoryMB) {
          console.warn(`Memory usage high: ${memoryMB.toFixed(2)}MB, forcing garbage collection`);
          if (global.gc) {
            global.gc();
          }
        }
      }
    }

    return textContent;
  } catch (error) {
    console.error('PDF extraction error:', error);
    throw new Error('Failed to extract text from PDF');
  }
}

async function extractTextFromWord(filePath) {
  try {
    const result = await mammoth.extractRawText({ path: filePath });
    return result.value || '';
  } catch (error) {
    console.error('Word extraction error:', error);
    throw new Error('Failed to extract text from Word document');
  }
}

async function extractTextFromFile(filePath, mimeType) {
  if (mimeType === 'application/pdf') {
    return extractTextFromPDF(filePath);
  }
  return extractTextFromWord(filePath);
}

function normalizeText(text) {
  return text.replace(/\r/g, '\n').replace(/ +/g, ' ').trim();
}

function parseResumeText(text, fileName = '') {
  const normalized = normalizeText(text);
  const lines = normalized
    .split(/\n+/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0);

  // Enhanced email extraction with multiple patterns (including spaced out text)
  let emailMatch = normalized.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
  if (!emailMatch) {
    // Try without spaces (for fragmented PDFs)
    const deSpaced = normalized.replace(/\s/g, '');
    const deSpacedMatch = deSpaced.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
    if (deSpacedMatch) emailMatch = deSpacedMatch;
  }

  // Enhanced phone extraction with international formats
  const phonePatterns = [
    /(?:\+?\d{1,3}[\s-]?)?\(?\d{3}\)?[\s-]?\d{3}[\s-]?\d{4}/,
    /(?:\+?\d{1,3}[\s-]?)?\d{10}/,
    /(?:\+?\d{1,3}[\s-]?)?\d{3}[\s-]?\d{3}[\s-]?\d{4}/,
    /\+91[\s-]?\d{10}/,
    /\d{10}/
  ];
  let phoneMatch = null;
  for (const pattern of phonePatterns) {
    phoneMatch = normalized.match(pattern);
    if (phoneMatch) break;
  }

  // Enhanced social media extraction
  const linkedinMatch = normalized.match(/(?:https?:\/\/)?(?:www\.)?linkedin\.com\/in\/[a-zA-Z0-9-_%\/]+/i) ||
    normalized.match(/(?:https?:\/\/)?(?:www\.)?linkedin\.com\/[a-zA-Z0-9-_%\/]+/i);
  const githubMatch = normalized.match(/(?:https?:\/\/)?(?:www\.)?github\.com\/[a-zA-Z0-9-_%\/]+/i);

  // Expanded skill keywords with more categories and normalization
  const skillKeywords = [
    // Frontend
    { name: 'JavaScript', aliases: ['javascript', 'js'] },
    { name: 'TypeScript', aliases: ['typescript', 'ts'] },
    { name: 'React', aliases: ['react', 'reactjs', 'react.js'] },
    { name: 'Vue.js', aliases: ['vue', 'vuejs', 'vue.js'] },
    { name: 'Angular', aliases: ['angular', 'angularjs'] },
    { name: 'HTML', aliases: ['html', 'html5'] },
    { name: 'CSS', aliases: ['css', 'css3'] },
    { name: 'Tailwind CSS', aliases: ['tailwind', 'tailwindcss'] },
    { name: 'Next.js', aliases: ['next', 'nextjs', 'next.js'] },
    { name: 'Nuxt.js', aliases: ['nuxt', 'nuxtjs', 'nuxt.js'] },
    { name: 'Svelte', aliases: ['svelte'] },
    { name: 'Redux', aliases: ['redux'] },
    { name: 'Webpack', aliases: ['webpack'] },
    { name: 'Vite', aliases: ['vite'] },
    { name: 'jQuery', aliases: ['jquery'] },
    { name: 'Bootstrap', aliases: ['bootstrap'] },
    { name: 'Material UI', aliases: ['material ui', 'mui'] },
    // Backend
    { name: 'Node.js', aliases: ['node', 'nodejs', 'node.js'] },
    { name: 'Express', aliases: ['express', 'express.js'] },
    { name: 'NestJS', aliases: ['nestjs', 'nest'] },
    { name: 'Python', aliases: ['python', 'py', 'python3'] },
    { name: 'Django', aliases: ['django'] },
    { name: 'Flask', aliases: ['flask'] },
    { name: 'FastAPI', aliases: ['fastapi'] },
    { name: 'Java', aliases: ['java'] },
    { name: 'Spring Boot', aliases: ['spring', 'spring boot', 'springboot'] },
    { name: 'C#', aliases: ['c#', 'csharp', '.net', 'dotnet'] },
    { name: 'PHP', aliases: ['php', 'laravel', 'symfony'] },
    { name: 'Ruby', aliases: ['ruby', 'rails'] },
    { name: 'Go', aliases: ['go', 'golang'] },
    { name: 'Rust', aliases: ['rust'] },
    { name: 'C++', aliases: ['c++', 'cpp'] },
    { name: 'Kotlin', aliases: ['kotlin'] },
    { name: 'Scala', aliases: ['scala'] },
    // Database
    { name: 'SQL', aliases: ['sql'] },
    { name: 'MySQL', aliases: ['mysql'] },
    { name: 'PostgreSQL', aliases: ['postgresql', 'postgres'] },
    { name: 'MongoDB', aliases: ['mongodb', 'mongo'] },
    { name: 'Redis', aliases: ['redis'] },
    { name: 'SQLite', aliases: ['sqlite'] },
    { name: 'Oracle', aliases: ['oracle'] },
    { name: 'DynamoDB', aliases: ['dynamodb'] },
    { name: 'Firebase', aliases: ['firebase'] },
    { name: 'Prisma', aliases: ['prisma'] },
    // DevOps & Cloud
    { name: 'AWS', aliases: ['aws', 'amazon web services'] },
    { name: 'Azure', aliases: ['azure', 'microsoft azure'] },
    { name: 'GCP', aliases: ['gcp', 'google cloud', 'google cloud platform'] },
    { name: 'Docker', aliases: ['docker', 'containerization'] },
    { name: 'Kubernetes', aliases: ['kubernetes', 'k8s'] },
    { name: 'Terraform', aliases: ['terraform'] },
    { name: 'Ansible', aliases: ['ansible'] },
    { name: 'CI/CD', aliases: ['ci/cd', 'cicd'] },
    { name: 'Jenkins', aliases: ['jenkins'] },
    { name: 'GitHub Actions', aliases: ['github actions'] },
    { name: 'GitLab CI', aliases: ['gitlab ci'] },
    { name: 'Linux', aliases: ['linux', 'ubuntu', 'centos', 'debian'] },
    { name: 'Bash', aliases: ['bash', 'shell scripting'] },
    // Tools & Frameworks
    { name: 'Git', aliases: ['git', 'version control'] },
    { name: 'GitHub', aliases: ['github'] },
    { name: 'GitLab', aliases: ['gitlab'] },
    { name: 'Bitbucket', aliases: ['bitbucket'] },
    { name: 'Jira', aliases: ['jira'] },
    { name: 'REST API', aliases: ['rest', 'restful', 'rest api'] },
    { name: 'GraphQL', aliases: ['graphql'] },
    { name: 'gRPC', aliases: ['grpc'] },
    { name: 'Microservices', aliases: ['microservices', 'micro services'] },
    { name: 'Serverless', aliases: ['serverless', 'lambda'] },
    { name: 'Agile', aliases: ['agile', 'scrum', 'kanban'] },
    { name: 'DevOps', aliases: ['devops'] }
  ];

  // Enhanced skill matching with aliases support
  const foundSkills = [];
  const matchedSkills = new Set();

  for (const skill of skillKeywords) {
    for (const alias of skill.aliases) {
      // Create regex that matches whole words (case insensitive)
      const regex = new RegExp(`\\b${alias.replace(/[.+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
      if (regex.test(normalized) && !matchedSkills.has(skill.name)) {
        foundSkills.push(skill.name);
        matchedSkills.add(skill.name);
        break;
      }
    }
  }

  // Dynamic missing skills based on job market trends
  const trendingSkills = [
    'TypeScript', 'GraphQL', 'Kubernetes', 'CI/CD', 'Docker', 'AWS', 'React', 'Node.js',
    'Python', 'Go', 'Rust', 'Next.js', 'Tailwind', 'Prisma', 'Serverless', 'Microservices'
  ];
  const missingSkills = trendingSkills
    .filter((skill) => !foundSkills.includes(skill))
    .slice(0, 5);

  // Enhanced name extraction with multiple strategies
  function extractName(lines) {
    const prohibitedPatterns = /@|linkedin|github|resume|curriculum|cv|experience|education|skills|contact|phone|email|address|summary|profile|university|college|school|institute|academy|goverment|government|pre-university|univercity|board|secondary|higher|technical|state|central|department|ministry|\d{4,}|%|\d+\.\d+/i;

    // Strategy 1: Fallback to filename if it looks like a name (HINT: this is often the most accurate)
    if (fileName) {
      const cleanFileName = fileName
        .replace(/\.[^/.]+$/, "") // remove extension
        .replace(/\[[^\]]*\]/g, "") // remove anything in [brackets]
        .replace(/\([^)]*\)/g, "") // remove anything in (parentheses)
        .replace(/[-_]/g, " ")
        .replace(/resume|cv|curriculum|vitae|final|latest|updated|copy/gi, "")
        .trim();

      const words = cleanFileName.split(/\s+/).filter(w => w.length > 1);
      if (words.length >= 1 && words.length <= 4 && !/^\d+$/.test(cleanFileName)) {
        return cleanFileName.split(' ')
          .filter(w => w.length > 0)
          .map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
          .join(' ');
      }
    }

    // Strategy 2: Look for 2-4 words that look like a name (Title Case or ALL CAPS)
    for (let i = 0; i < Math.min(lines.length, 10); i++) {
      const line = lines[i].trim();
      if (!line || prohibitedPatterns.test(line) || /[0-9%]/.test(line)) continue;

      const words = line.split(/\s+/).filter(w => w.length >= 1);
      // Name typically has 1-4 words
      if (words.length >= 1 && words.length <= 4) {
        // Check if words are either Title Case or ALL CAPS
        const isNameFormat = words.every(word =>
          (/^[A-Z][a-z'-]+$/.test(word) || /^[A-Z]{1,20}$/.test(word)) && word.length >= 1
        );

        if (isNameFormat && !prohibitedPatterns.test(line)) {
          return line;
        }
      }
    }

    // Strategy 2: Look for email and extract name from it
    const emailLine = lines.find(line => line.includes('@'));
    if (emailLine) {
      const emailMatch = emailLine.match(/([a-zA-Z0-9._%+-]+)@/);
      if (emailMatch) {
        const emailName = emailMatch[1]
          .replace(/[._]/g, ' ')
          .replace(/\d+/g, '')
          .trim();
        // Convert to title case
        return emailName.split(' ')
          .filter(w => w.length > 0)
          .map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
          .join(' ');
      }
    }

    // Strategy 4: Look for a line that matches name-like pattern (Capitalized words)
    for (const line of lines.slice(0, 10)) {
      const trimmed = line.trim();
      if (trimmed.length > 2 && trimmed.length < 30 && /^[A-Z][a-z]+(\s+[A-Z][a-z]+)+$/.test(trimmed) && !prohibitedPatterns.test(trimmed)) {
        return trimmed;
      }
    }

    return 'Professional Candidate';
  }

  const name = extractName(lines);

  // Enhanced education extraction with structured parsing
  function extractEducation(lines) {
    const education = [];
    const eduKeywords = [
      'bachelor', 'master', 'phd', 'doctorate', 'mba', 'b.sc', 'b.e', 'b.tech', 'm.tech', 'm.e',
      'bs', 'ba', 'ms', 'ma', 'degree', 'diploma', 'certificate', 'certification'
    ];
    const institutionKeywords = ['university', 'college', 'institute', 'school', 'academy'];

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].toLowerCase();

      // Check if this line contains education keywords using word boundaries
      const hasDegree = eduKeywords.some(kw => {
        const escaped = kw.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&');
        return new RegExp(`\\b${escaped}\\b`, 'i').test(line);
      });
      const hasInstitution = institutionKeywords.some(kw => {
        const escaped = kw.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&');
        return new RegExp(`\\b${escaped}\\b`, 'i').test(line);
      });

      if (hasDegree || hasInstitution) {
        // Get current line and potentially the next line for more context
        let eduEntry = lines[i].trim();

        // Check if next line is part of this entry (year or additional details)
        if (i + 1 < lines.length) {
          const nextLine = lines[i + 1].trim();
          if (/\d{4}/.test(nextLine) && nextLine.length < 50) {
            eduEntry += ' - ' + nextLine;
            i++; // Skip the next line since we included it
          }
        }

        if (eduEntry.length > 0 && !education.includes(eduEntry)) {
          education.push(eduEntry);
        }

        if (education.length >= 3) break;
      }
    }

    return education;
  }

  const education = extractEducation(lines);

  // Enhanced section detection
  const experienceIndex = lines.findIndex((line) =>
    /\b(Experience|Work History|Professional Experience|Employment|Work Experience)\b/i.test(line)
  );
  const educationIndex = lines.findIndex((line) =>
    /\b(Education|Academic Background|Qualifications|Academic|Education History)\b/i.test(line)
  );
  const skillsIndex = lines.findIndex((line) =>
    /\b(Skills|Technical Skills|Core Competencies|Technologies|Tech Stack)\b/i.test(line)
  );

  const summaryIndex = lines.findIndex((line) =>
    /\b(Summary|Profile|Professional Summary|About Me|Objective|Career Summary)\b/i.test(line)
  );

  const sectionIndices = [
    experienceIndex, educationIndex, skillsIndex, summaryIndex
  ].filter(idx => idx >= 0).sort((a, b) => a - b);

  function getSectionBound(startIndex, maxLines) {
    if (startIndex < 0) return -1;
    let nextHeading = lines.length;
    for (const idx of sectionIndices) {
      if (idx > startIndex && idx < nextHeading) {
        nextHeading = idx;
      }
    }
    return Math.min(nextHeading, startIndex + maxLines);
  }

  // Extract experience section
  const experienceSection = experienceIndex >= 0
    ? lines.slice(experienceIndex, getSectionBound(experienceIndex, 12))
    : [];

  // Extract summary section
  const summarySection = summaryIndex >= 0
    ? lines.slice(summaryIndex, getSectionBound(summaryIndex, 8))
    : [];

  // Extract skills section
  const skillsSection = skillsIndex >= 0
    ? lines.slice(skillsIndex, getSectionBound(skillsIndex, 10))
    : [];

  const summary = summarySection.join(' ').replace(/^(Summary|Profile|Professional Summary|About Me|Objective)[\s:]*/i, '').trim() || 'No summary section found in the resume.';
  const experienceSummary = experienceSection.join(' ').replace(/^(Experience|Work History|Professional Experience|Employment)[\s:]*/i, '').trim() || 'No experience section detected.';

  // Extract location with more patterns
  const locationPatterns = [
    /\b(?:City|Location|Based in|Located in|Living in|Residing in)\s*:?\s*([A-Za-z\s,]+?)(?:\n|$)/i,
    /\b([A-Z][a-z]+(?:\s+[A-Z][a-z]+)?(?:\s*,\s*[A-Z]{2})?)\s*(?:\n|$)/
  ];
  let location = null;
  for (const pattern of locationPatterns) {
    const match = normalized.match(pattern);
    if (match) {
      location = match[1] || match[0];
      break;
    }
  }

  return {
    name,
    email: emailMatch ? emailMatch[0] : null,
    phone: phoneMatch ? phoneMatch[0] : null,
    linkedin: linkedinMatch ? linkedinMatch[0] : null,
    github: githubMatch ? githubMatch[0] : null,
    location,
    summary,
    experienceSummary,
    experience: [],
    education,
    skills: foundSkills,
    missingSkills,
    skillsSection: skillsSection.join(', ') || ''
  };
}



// Routes

// Root informational endpoint
app.get('/', (req, res) => {
  res.send('Resume Analyzer backend is running. Use /api endpoints for uploads and analysis.');
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Upload resume
app.post('/api/upload-resume', upload.single('resume'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const fileUrl = `/uploads/${req.file.filename}`;
    const filePath = req.file.filename;

    res.json({
      success: true,
      message: 'Resume uploaded successfully',
      data: {
        fileName: req.file.originalname,
        fileSize: req.file.size,
        fileUrl,
        filePath,
        uploadedAt: new Date().toISOString(),
      },
    });
  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Analyze resume
app.post('/api/analyze-resume', async (req, res) => {
  try {
    const { extractedText, fileName } = req.body;

    if (!extractedText || typeof extractedText !== 'string') {
      return res.status(400).json({ error: 'Extracted text is required to analyze the resume.' });
    }

    const normalizedText = extractedText.trim();
    if (normalizedText.length < 10) {
      return res.status(400).json({
        error: 'Could not extract readable text from this PDF. Please upload a text-based PDF, not a scanned image.',
      });
    }

    // Log memory usage before analysis
    const memoryBefore = process.memoryUsage();
    console.log(`Memory before analysis: ${(memoryBefore.heapUsed / 1024 / 1024).toFixed(2)}MB`);

    // First try AI parsing for high accuracy, fallback to regex
    let parsedResume = await performAIParsing(normalizedText);
    if (!parsedResume) {
      console.log('Falling back to local regex parser');
      parsedResume = parseResumeText(normalizedText, fileName);
    } else {
      console.log('AI Parsing successful');
    }

    let analysisResult;
    try {
      analysisResult = await performAIAnalysis(normalizedText, parsedResume);
    } catch (aiError) {
      console.warn('AI analysis failed or key missing, falling back to basic extraction:', aiError.message);
      // Fallback to basic parsed data
      const baseScore = scoreResume(parsedResume);
      analysisResult = {
        matchScore: baseScore,
        scoreLabel: baseScore >= 80 ? 'Excellent' : baseScore >= 60 ? 'Good' : 'Needs Improvement',
        keywordMatch: Math.min(100, parsedResume.skills.length * 5),
        clarityAndImpact: 70,
        formatting: 80,
        atsCompatibility: baseScore,
        skillsFound: parsedResume.skills,
        missingSkills: parsedResume.missingSkills,
        proTip: 'Add more quantifiable achievements to improve your score.',
        summary: parsedResume.summary || 'Summary could not be determined.',
        suggestions: [
          { title: 'Add LinkedIn', description: 'Add your LinkedIn profile', priority: 'medium' }
        ],
        candidateName: parsedResume.name,
        experience: parsedResume.experience || [],
        education: parsedResume.education || [],
        contactInfo: {
          email: parsedResume.email,
          phone: parsedResume.phone,
          linkedin: parsedResume.linkedin,
          github: parsedResume.github,
          location: parsedResume.location
        }
      };
    }

    // Log memory usage after analysis
    const memoryAfter = process.memoryUsage();
    console.log(`Memory after analysis: ${(memoryAfter.heapUsed / 1024 / 1024).toFixed(2)}MB`);
    console.log(`Memory delta: ${((memoryAfter.heapUsed - memoryBefore.heapUsed) / 1024 / 1024).toFixed(2)}MB`);

    const analysisId = Date.now().toString();
    analyses.set(analysisId, {
      id: analysisId,
      fileName: fileName || 'uploaded-document.pdf',
      extractedText: normalizedText,
      parsedResume,
      result: analysisResult,
      createdAt: new Date().toISOString(),
    });

    res.json({
      success: true,
      analysisId,
      fileName: fileName || 'uploaded-document.pdf',
      parsedResume,
      result: analysisResult,
    });
  } catch (error) {
    console.error('Analysis error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get analysis by ID
app.get('/api/analysis/:id', (req, res) => {
  const analysis = analyses.get(req.params.id);
  if (!analysis) {
    return res.status(404).json({ error: 'Analysis not found' });
  }
  res.json({ success: true, data: analysis });
});

// Compare two resumes
app.post('/api/compare-resumes', async (req, res) => {
  try {
    const { resume1Text, resume2Text, resume1Name, resume2Name } = req.body;

    if (!resume1Text || !resume2Text) {
      return res.status(400).json({ success: false, error: 'Both resumes are required' });
    }

    // First try AI parsing for both, fallback to regex
    let parse1 = await performAIParsing(resume1Text);
    if (!parse1) parse1 = parseResumeText(resume1Text, resume1Name);

    let parse2 = await performAIParsing(resume2Text);
    if (!parse2) parse2 = parseResumeText(resume2Text, resume2Name);

    // Score both resumes
    const score1Result = scoreResume(parse1);
    const score2Result = scoreResume(parse2);

    const skills1 = parse1.skills || [];
    const skills2 = parse2.skills || [];

    const commonSkills = skills1.filter(skill =>
      skills2.some(s2 => s2.toLowerCase() === skill.toLowerCase())
    );
    const uniqueToResume1 = skills1.filter(skill =>
      !skills2.some(s2 => s2.toLowerCase() === skill.toLowerCase())
    );
    const uniqueToResume2 = skills2.filter(skill =>
      !skills1.some(s1 => s1.toLowerCase() === skill.toLowerCase())
    );

    const s1 = score1Result;
    const s2 = score2Result;
    const betterResume = s1 >= s2 ? resume1Name : resume2Name;
    const scoreDifference = s1 - s2;

    const comparisonResult = {
      resume1: {
        name: resume1Name || 'Resume 1',
        score: s1,
        skillsCount: skills1.length,
        email: parse1.email,
        phone: parse1.phone,
      },
      resume2: {
        name: resume2Name || 'Resume 2',
        score: s2,
        skillsCount: skills2.length,
        email: parse2.email,
        phone: parse2.phone,
      },
      comparison: {
        betterResume,
        scoreDifference,
        commonSkills,
        uniqueToResume1,
        uniqueToResume2
      }
    };

    res.json({ success: true, comparison: comparisonResult });
  } catch (error) {
    console.error('Compare error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get job matches
app.get('/api/job-matches', (req, res) => {
  res.json({
    success: true,
    count: 0,
    data: [],
  });
});

// Compare resume with job description
app.post('/api/compare', async (req, res) => {
  try {
    const { resumeText, jobDescription } = req.body;

    if (!resumeText || !jobDescription) {
      return res.status(400).json({ error: 'Resume text and job description are required' });
    }

    // Calculate similarity score
    const score = calculateMatchScore(resumeText, jobDescription);

    // Extract missing keywords
    const missingKeywords = extractMissingKeywords(resumeText, jobDescription);

    res.json({
      success: true,
      data: {
        matchScore: score,
        missingKeywords,
        suggestions: generateSuggestions(score, missingKeywords),
      },
    });
  } catch (error) {
    console.error('Comparison error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Resume History/Versioning Routes

// Save resume version
app.post('/api/resume-versions', async (req, res) => {
  try {
    const { userId, fileName, extractedText, parsedResume, analysisResult, versionLabel } = req.body;

    if (!userId || !extractedText) {
      return res.status(400).json({ error: 'User ID and extracted text are required' });
    }

    const versionId = Date.now().toString();
    const version = {
      id: versionId,
      userId,
      fileName: fileName || 'resume.pdf',
      extractedText,
      parsedResume,
      analysisResult,
      versionLabel: versionLabel || `Version ${new Date().toLocaleDateString()}`,
      createdAt: new Date().toISOString(),
    };

    // Store in user's versions map
    if (!resumeVersions.has(userId)) {
      resumeVersions.set(userId, []);
    }
    resumeVersions.get(userId).push(version);

    res.json({
      success: true,
      version,
    });
  } catch (error) {
    console.error('Save version error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get all resume versions for a user
app.get('/api/resume-versions/:userId', (req, res) => {
  const { userId } = req.params;
  const versions = resumeVersions.get(userId) || [];

  res.json({
    success: true,
    versions: versions.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)),
  });
});

// Get specific resume version
app.get('/api/resume-versions/:userId/:versionId', (req, res) => {
  const { userId, versionId } = req.params;
  const versions = resumeVersions.get(userId) || [];
  const version = versions.find(v => v.id === versionId);

  if (!version) {
    return res.status(404).json({ error: 'Version not found' });
  }

  res.json({
    success: true,
    version,
  });
});

// Delete resume version
app.delete('/api/resume-versions/:userId/:versionId', (req, res) => {
  const { userId, versionId } = req.params;
  const versions = resumeVersions.get(userId) || [];
  const index = versions.findIndex(v => v.id === versionId);

  if (index === -1) {
    return res.status(404).json({ error: 'Version not found' });
  }

  versions.splice(index, 1);
  resumeVersions.set(userId, versions);

  res.json({
    success: true,
    message: 'Version deleted successfully',
  });
});

// Compare two resume versions
app.post('/api/resume-versions/compare', async (req, res) => {
  try {
    const { userId, versionId1, versionId2 } = req.body;

    if (!userId || !versionId1 || !versionId2) {
      return res.status(400).json({ error: 'User ID and both version IDs are required' });
    }

    const versions = resumeVersions.get(userId) || [];
    const version1 = versions.find(v => v.id === versionId1);
    const version2 = versions.find(v => v.id === versionId2);

    if (!version1 || !version2) {
      return res.status(404).json({ error: 'One or both versions not found' });
    }

    const comparison = compareResumeVersions(version1, version2);

    res.json({
      success: true,
      comparison,
    });
  } catch (error) {
    console.error('Compare versions error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Export Analysis Report Route
app.post('/api/export-report', async (req, res) => {
  try {
    const { analysisResult, parsedResume, fileName } = req.body;

    if (!analysisResult || !parsedResume) {
      return res.status(400).json({ error: 'Analysis result and parsed resume are required' });
    }

    const reportHtml = generateReportHtml(analysisResult, parsedResume, fileName);

    res.json({
      success: true,
      reportHtml,
    });
  } catch (error) {
    console.error('Export report error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Interview Preparation Route
app.post('/api/interview-questions', async (req, res) => {
  try {
    const { extractedText, parsedResume, jobDescription } = req.body;

    if (!extractedText) {
      return res.status(400).json({ error: 'Extracted text is required' });
    }

    const questions = await generateInterviewQuestions(extractedText, parsedResume, jobDescription);

    res.json({
      success: true,
      questions,
    });
  } catch (error) {
    console.error('Interview questions error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Route handled above (lines 615-681)


// In-memory storage for resume versions (replace with Firestore in production)
const resumeVersions = new Map();

// Helper function to compare two resume versions
function compareResumeVersions(version1, version2) {
  const scoreDiff = version2.analysisResult.matchScore - version1.analysisResult.matchScore;
  const skillsAdded = version2.analysisResult.skillsFound.filter(
    skill => !version1.analysisResult.skillsFound.includes(skill)
  );
  const skillsRemoved = version1.analysisResult.skillsFound.filter(
    skill => !version2.analysisResult.skillsFound.includes(skill)
  );

  return {
    version1: {
      id: version1.id,
      label: version1.versionLabel,
      createdAt: version1.createdAt,
      matchScore: version1.analysisResult.matchScore,
      skillsCount: version1.analysisResult.skillsFound.length,
    },
    version2: {
      id: version2.id,
      label: version2.versionLabel,
      createdAt: version2.createdAt,
      matchScore: version2.analysisResult.matchScore,
      skillsCount: version2.analysisResult.skillsFound.length,
    },
    scoreDifference: scoreDiff,
    skillsAdded,
    skillsRemoved,
    improvement: scoreDiff > 0 ? 'Improved' : scoreDiff < 0 ? 'Declined' : 'No Change',
  };
}

// Helper function to generate HTML report
function generateReportHtml(analysisResult, parsedResume, fileName) {
  const date = new Date().toLocaleDateString();
  const contact = analysisResult.contactInfo || {};

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Resume Analysis Report - ${analysisResult.candidateName || 'Candidate'}</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background: #0f172a; color: #e2e8f0; padding: 40px; line-height: 1.6; }
    .container { max-width: 900px; margin: 0 auto; background: #1e293b; border-radius: 24px; padding: 50px; box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5); }
    .header { text-align: center; margin-bottom: 40px; padding-bottom: 30px; border-bottom: 2px solid #334155; }
    .header h1 { font-size: 36px; color: #60a5fa; margin-bottom: 10px; font-weight: 800; }
    .header p { color: #94a3b8; font-size: 14px; text-transform: uppercase; letter-spacing: 2px; }
    
    .candidate-info { display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; margin-bottom: 40px; background: #334155; padding: 25px; border-radius: 16px; }
    .info-item { display: flex; flex-direction: column; }
    .info-label { font-size: 10px; text-transform: uppercase; color: #94a3b8; font-weight: bold; margin-bottom: 5px; }
    .info-value { font-size: 15px; color: #e2e8f0; font-weight: 600; }

    .score-section { text-align: center; margin-bottom: 50px; display: flex; align-items: center; justify-content: center; gap: 40px; }
    .score-circle { width: 140px; height: 140px; border-radius: 50%; background: linear-gradient(135deg, #3b82f6, #8b5cf6); display: flex; flex-direction: column; align-items: center; justify-content: center; box-shadow: 0 0 30px rgba(59, 130, 246, 0.3); }
    .score-circle span.value { font-size: 48px; font-weight: 800; color: white; line-height: 1; }
    .score-circle span.label { font-size: 12px; color: rgba(255,255,255,0.8); text-transform: uppercase; font-weight: bold; }
    .score-details { text-align: left; }
    .score-label { font-size: 28px; font-weight: 800; color: #60a5fa; margin-bottom: 5px; }
    .score-desc { color: #94a3b8; font-size: 14px; }

    .section { margin-bottom: 40px; }
    .section h2 { font-size: 22px; color: #60a5fa; margin-bottom: 20px; padding-bottom: 12px; border-bottom: 2px solid #334155; display: flex; align-items: center; gap: 10px; }
    
    .metrics-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 15px; }
    .metric-card { background: #334155; padding: 20px; border-radius: 12px; text-align: center; border: 1px solid rgba(255,255,255,0.05); }
    .metric-label { font-size: 10px; color: #94a3b8; margin-bottom: 10px; text-transform: uppercase; font-weight: bold; }
    .metric-value { font-size: 24px; font-weight: 800; color: #60a5fa; }

    .experience-item { margin-bottom: 25px; padding-left: 20px; border-left: 3px solid #3b82f6; }
    .exp-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 8px; }
    .exp-role { font-size: 18px; font-weight: 700; color: #e2e8f0; }
    .exp-date { font-size: 12px; color: #94a3b8; font-weight: 600; }
    .exp-company { font-size: 14px; color: #60a5fa; font-weight: 600; margin-bottom: 10px; }
    .exp-desc { font-size: 14px; color: #cbd5e1; }

    .edu-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; }
    .edu-card { background: rgba(255,255,255,0.03); padding: 20px; border-radius: 12px; border: 1px solid rgba(255,255,255,0.05); }
    .edu-inst { font-size: 16px; font-weight: 700; color: #e2e8f0; margin-bottom: 5px; }
    .edu-degree { font-size: 13px; color: #60a5fa; font-weight: 600; }
    .edu-year { font-size: 11px; color: #94a3b8; margin-top: 5px; }

    .skills-list { display: flex; flex-wrap: wrap; gap: 10px; }
    .skill-tag { background: #3b82f6; color: white; padding: 6px 14px; border-radius: 20px; font-size: 13px; font-weight: 600; }
    .missing-skill { background: #ef4444; }

    .suggestions-list { list-style: none; }
    .suggestions-list li { padding: 15px; margin-bottom: 12px; background: rgba(59, 130, 246, 0.05); border-radius: 12px; border-left: 5px solid #3b82f6; font-size: 14px; color: #cbd5e1; }
    
    .pro-tip { background: linear-gradient(135deg, #8b5cf6, #6366f1); padding: 30px; border-radius: 16px; margin-top: 40px; position: relative; overflow: hidden; }
    .pro-tip h3 { color: white; margin-bottom: 10px; font-size: 20px; position: relative; z-index: 1; }
    .pro-tip p { color: #e0e7ff; font-size: 15px; position: relative; z-index: 1; }
    .pro-tip::after { content: '💡'; position: absolute; right: -20px; bottom: -20px; font-size: 100px; opacity: 0.1; }

    .footer { text-align: center; margin-top: 50px; padding-top: 30px; border-top: 2px solid #334155; color: #64748b; font-size: 12px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>Resume Analysis Report</h1>
      <p>System Generated on ${date}</p>
    </div>

    <div class="candidate-info">
      <div class="info-item">
        <span class="info-label">Candidate Name</span>
        <span class="info-value">${analysisResult.candidateName || 'Not Found'}</span>
      </div>
      <div class="info-item">
        <span class="info-label">Email Address</span>
        <span class="info-value">${contact.email || 'Not Found'}</span>
      </div>
      <div class="info-item">
        <span class="info-label">Phone Number</span>
        <span class="info-value">${contact.phone || 'Not Found'}</span>
      </div>
      <div class="info-item">
        <span class="info-label">Location</span>
        <span class="info-value">${contact.location || 'Not Found'}</span>
      </div>
      <div class="info-item">
        <span class="info-label">LinkedIn</span>
        <span class="info-value">${contact.linkedin || 'Not Found'}</span>
      </div>
      <div class="info-item">
        <span class="info-label">GitHub</span>
        <span class="info-value">${contact.github || 'Not Found'}</span>
      </div>
    </div>

    <div class="score-section">
      <div class="score-circle">
        <span class="value">${analysisResult.matchScore}</span>
        <span class="label">Score</span>
      </div>
      <div class="score-details">
        <div class="score-label">${analysisResult.scoreLabel}</div>
        <div class="score-desc">Overall ATS compatibility score based on content, format, and keywords.</div>
      </div>
    </div>

    <div class="section">
      <h2>Performance Metrics</h2>
      <div class="metrics-grid">
        <div class="metric-card">
          <div class="metric-label">Keyword Match</div>
          <div class="metric-value">${analysisResult.keywordMatch}%</div>
        </div>
        <div class="metric-card">
          <div class="metric-label">Clarity</div>
          <div class="metric-value">${analysisResult.clarityAndImpact}%</div>
        </div>
        <div class="metric-card">
          <div class="metric-label">Formatting</div>
          <div class="metric-value">${analysisResult.formatting}%</div>
        </div>
        <div class="metric-card">
          <div class="metric-label">ATS Ready</div>
          <div class="metric-value">${analysisResult.atsCompatibility}%</div>
        </div>
      </div>
    </div>

    <div class="section">
      <h2>Professional Summary</h2>
      <p style="color: #cbd5e1; font-size: 15px;">${analysisResult.summary || 'No summary available.'}</p>
    </div>

    ${analysisResult.experience && analysisResult.experience.length > 0 ? `
    <div class="section">
      <h2>Work History</h2>
      ${analysisResult.experience.map(exp => `
        <div class="experience-item">
          <div class="exp-header">
            <span class="exp-role">${exp.role || 'Role'}</span>
            <span class="exp-date">${exp.duration || ''}</span>
          </div>
          <div class="exp-company">${exp.company || ''}</div>
          <div class="exp-desc">${exp.description || ''}</div>
        </div>
      `).join('')}
    </div>
    ` : ''}

    ${analysisResult.education && analysisResult.education.length > 0 ? `
    <div class="section">
      <h2>Education</h2>
      <div class="edu-grid">
        ${analysisResult.education.map(edu => `
          <div class="edu-card">
            <div class="edu-inst">${edu.institution || ''}</div>
            <div class="edu-degree">${edu.degree || ''}</div>
            <div class="edu-year">${edu.year || ''}</div>
          </div>
        `).join('')}
      </div>
    </div>
    ` : ''}

    <div class="section">
      <h2>Skills Identified (${analysisResult.skillsFound.length})</h2>
      <div class="skills-list">
        ${analysisResult.skillsFound.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
      </div>
    </div>

    ${analysisResult.missingSkills.length > 0 ? `
    <div class="section">
      <h2>Missing Key Skills (${analysisResult.missingSkills.length})</h2>
      <div class="skills-list">
        ${analysisResult.missingSkills.map(skill => `<span class="skill-tag missing-skill">${skill}</span>`).join('')}
      </div>
    </div>
    ` : ''}

    <div class="section">
      <h2>Strategic Suggestions</h2>
      <ul class="suggestions-list">
        ${analysisResult.suggestions.map(suggestion => `<li>${typeof suggestion === 'string' ? suggestion : (suggestion.title + ': ' + suggestion.description)}</li>`).join('')}
      </ul>
    </div>

    <div class="pro-tip">
      <h3>Strategic Career Advice</h3>
      <p>${analysisResult.proTip}</p>
    </div>

    <div class="footer">
      <p>SOLARIS Professional Analytics Engine | ${fileName || 'resume.pdf'}</p>
      <p>&copy; 2026 Smart Resume Analyzer AI</p>
    </div>
  </div>
</body>
</html>
  `;
}

// Helper function to generate interview questions
async function generateInterviewQuestions(extractedText, parsedResume, jobDescription) {
  const apiKey = process.env.ANTHROPIC_API_KEY;

  if (!apiKey || apiKey === 'your-anthropic-api-key' || apiKey.startsWith('your-')) {
    // Return fallback questions if API key is not configured
    return generateFallbackQuestions(parsedResume);
  }

  const systemInstructions = `You are an expert interviewer and career coach. Based on the resume and optional job description, generate relevant interview questions.
Return only valid JSON with the following structure:
{
  "technicalQuestions": array of strings (5-8 technical questions),
  "behavioralQuestions": array of strings (5-8 behavioral questions),
  "roleSpecificQuestions": array of strings (3-5 role-specific questions),
  "tips": array of strings (3-5 interview tips)
}`;

  try {
    const prompt = jobDescription
      ? `Resume:\n${extractedText}\n\nJob Description:\n${jobDescription}`
      : `Resume:\n${extractedText}`;

    const response = await anthropic.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 1500,
      temperature: 0.3,
      system: systemInstructions,
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
    });

    const rawOutput = response.content[0]?.text || '';
    const cleanedOutput = rawOutput.replace(/```json|```/gi, '').trim();

    let parsed;
    try {
      parsed = JSON.parse(cleanedOutput);
    } catch (parseError) {
      console.error('Claude JSON parsing error:', parseError);
      return generateFallbackQuestions(parsedResume);
    }

    return {
      technicalQuestions: Array.isArray(parsed.technicalQuestions) ? parsed.technicalQuestions : [],
      behavioralQuestions: Array.isArray(parsed.behavioralQuestions) ? parsed.behavioralQuestions : [],
      roleSpecificQuestions: Array.isArray(parsed.roleSpecificQuestions) ? parsed.roleSpecificQuestions : [],
      tips: Array.isArray(parsed.tips) ? parsed.tips : [],
    };
  } catch (error) {
    console.error('generateInterviewQuestions error:', error);
    return generateFallbackQuestions(parsedResume);
  }
}

// Fallback interview questions generator
function generateFallbackQuestions(parsedResume) {
  const skills = parsedResume?.skills || [];
  const experience = parsedResume?.experienceSummary || '';

  return {
    technicalQuestions: [
      'Can you explain your experience with the technologies listed in your resume?',
      'What was the most challenging technical problem you solved recently?',
      'How do you stay updated with the latest developments in your field?',
      'Describe your approach to debugging and troubleshooting.',
      'Can you walk me through a project where you used ' + (skills[0] || 'a key technology') + '?',
      'How do you ensure code quality and maintainability in your projects?',
      'What is your experience with version control and collaborative development?',
    ],
    behavioralQuestions: [
      'Tell me about a time you had to work with a difficult team member.',
      'Describe a situation where you had to meet a tight deadline.',
      'How do you handle constructive criticism?',
      'Tell me about a project that failed and what you learned from it.',
      'How do you prioritize your work when managing multiple tasks?',
      'Describe your leadership style and give an example.',
      'How do you approach learning new technologies or skills?',
    ],
    roleSpecificQuestions: [
      'What interests you most about this role and company?',
      'How do your skills and experience align with what we are looking for?',
      'What value can you bring to our team in the first 90 days?',
      'Where do you see yourself professionally in the next 3-5 years?',
    ],
    tips: [
      'Research the company thoroughly before the interview',
      'Prepare specific examples using the STAR method (Situation, Task, Action, Result)',
      'Ask thoughtful questions about the role and team',
      'Be honest about your skills and willing to learn',
      'Follow up with a thank you note after the interview',
    ],
  };
}

// Helper function to compare two resumes
function compareTwoResumes(resume1Text, resume2Text, resume1Name, resume2Name) {
  const parsed1 = parseResumeText(resume1Text);
  const parsed2 = parseResumeText(resume2Text);

  const skills1 = new Set(parsed1.skills.map(s => s.toLowerCase()));
  const skills2 = new Set(parsed2.skills.map(s => s.toLowerCase()));

  const commonSkills = [...skills1].filter(skill => skills2.has(skill));
  const uniqueToResume1 = [...skills1].filter(skill => !skills2.has(skill));
  const uniqueToResume2 = [...skills2].filter(skill => !skills1.has(skill));

  const score1 = scoreResume(parsed1);
  const score2 = scoreResume(parsed2);

  return {
    resume1: {
      name: resume1Name || 'Resume 1',
      score: score1,
      skillsCount: parsed1.skills.length,
      skills: parsed1.skills,
      email: parsed1.email,
      phone: parsed1.phone,
    },
    resume2: {
      name: resume2Name || 'Resume 2',
      score: score2,
      skillsCount: parsed2.skills.length,
      skills: parsed2.skills,
      email: parsed2.email,
      phone: parsed2.phone,
    },
    comparison: {
      scoreDifference: score2 - score1,
      commonSkills,
      uniqueToResume1,
      uniqueToResume2,
      betterResume: score2 > score1 ? resume2Name || 'Resume 2' : score1 > score2 ? resume1Name || 'Resume 1' : 'Tie',
    },
  };
}

// New High-Precision AI Parser
async function performAIParsing(pdfText) {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey || apiKey === 'your-anthropic-api-key' || apiKey.startsWith('your-')) {
    return null; // Fallback to regex parser
  }

  const prompt = `You are a Resume Parser AI.

Extract structured data from resume text.

IMPORTANT:
- Do NOT change JSON structure
- Do NOT add/remove fields
- Only improve accuracy

------------------------

RETURN JSON:

{
  "name": "",
  "email": "",
  "phone": "",
  "linkedin": "",
  "github": "",
  "location": "",
  "skills": [],
  "summary": "",
  "experience": [
    {
      "company": "",
      "role": "",
      "duration": "",
      "description": ""
    }
  ],
  "education": [
    {
      "institution": "",
      "degree": "",
      "year": ""
    }
  ]
}

------------------------

NAME EXTRACTION (VERY STRICT):

- Extract ONLY the real full name of the candidate
- The name is usually at the top of the resume
- Ignore:
  - File names (e.g., "AbhiResume", "resume.pdf")
  - Words in brackets like "(canva)"
  - Emails, usernames, or IDs
- Remove any special characters or brackets
- Name should contain only alphabets and spaces
- Prefer 2–3 word full name (e.g., "Abhishek Kumar")

If multiple options exist:
- Choose the cleanest and most complete name

If no valid name found:
- Return "Not Found"

------------------------

OTHER RULES:
- Extract skills, email, phone normally
- Remove duplicates in skills
- Clean broken text
- EXPERIENCE: Extract each job as an object. If a description is long, summarize it into 2-3 impact-driven bullet points.
- EDUCATION: Extract each degree/certification as an object.
- CONTACT: Look for LinkedIn, GitHub, and Location (City, Country) specifically.

------------------------

RESUME TEXT:
${pdfText}`;

  try {
    const response = await anthropic.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 2000,
      temperature: 0.1,
      messages: [{ role: 'user', content: prompt }],
    });

    const rawOutput = response.content[0]?.text || '';
    const cleanedOutput = rawOutput.replace(/```json|```/gi, '').trim();
    return JSON.parse(cleanedOutput);
  } catch (err) {
    console.error('AI Parsing error:', err);
    return null;
  }
}

// AI Analysis function
async function performAIAnalysis(fullText, parsedResume) {
  const apiKey = process.env.ANTHROPIC_API_KEY;

  if (!apiKey || apiKey === 'your-anthropic-api-key' || apiKey.startsWith('your-')) {
    console.error('❌ ANTHROPIC_API_KEY is missing or invalid in backend/.env');
    throw new Error('ANTHROPIC_API_KEY is not configured. Please set it in backend/.env file.');
  }

  const systemInstructions = `You are a Resume Parser AI. Extract structured data from resume text.

IMPORTANT:
- Only improve accuracy
- Return ONLY valid JSON

NAME EXTRACTION (VERY STRICT):
- Extract ONLY the real full name of the candidate
- The name is usually at the top of the resume
- Ignore:
  - File names (e.g., "AbhiResume", "resume.pdf")
  - Words in brackets like "(canva)"
  - Emails, usernames, or IDs
- Remove any special characters or brackets
- Name should contain only alphabets and spaces
- Prefer 2–3 word full name (e.g., "Abhishek Kumar")

If no valid name found, return "Not Found" for candidateName.

JSON structure:
{
  "matchScore": number (0-100),
  "scoreLabel": "string",
  "keywordMatch": number (0-100),
  "clarityAndImpact": number (0-100),
  "formatting": number (0-100),
  "atsCompatibility": number (0-100),
  "skillsFound": ["string"],
  "missingSkills": ["string"],
  "proTip": "string",
  "summary": "string",
  "suggestions": ["string"],
  "candidateName": "string",
  "email": "string",
  "phone": "string",
  "linkedin": "string",
  "github": "string",
  "location": "string",
  "experience": [
    {
      "company": "string",
      "role": "string",
      "duration": "string",
      "description": "string"
    }
  ],
  "education": [
    {
      "institution": "string",
      "degree": "string",
      "year": "string"
    }
  ]
}`;

  try {
    const response = await anthropic.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 2048,
      temperature: 0.2,
      system: systemInstructions,
      messages: [
        {
          role: 'user',
          content: `Resume text:\n${fullText}`,
        },
      ],
    });

    const rawOutput = response.content[0]?.text || '';
    const cleanedOutput = rawOutput.replace(/```json|```/gi, '').trim();

    let parsed;
    try {
      parsed = JSON.parse(cleanedOutput);
    } catch (parseError) {
      console.error('Claude JSON parsing error:', parseError, 'rawOutput:', rawOutput);
      throw new Error('AI analysis failed: Claude returned an unexpected response.');
    }

    return {
      matchScore: typeof parsed.matchScore === 'number' ? parsed.matchScore : 0,
      scoreLabel: parsed.scoreLabel || 'Needs Improvement',
      keywordMatch: typeof parsed.keywordMatch === 'number' ? parsed.keywordMatch : 0,
      clarityAndImpact: typeof parsed.clarityAndImpact === 'number' ? parsed.clarityAndImpact : 0,
      formatting: typeof parsed.formatting === 'number' ? parsed.formatting : 0,
      atsCompatibility: typeof parsed.atsCompatibility === 'number' ? parsed.atsCompatibility : 0,
      skillsFound: Array.isArray(parsed.skillsFound) ? parsed.skillsFound : [],
      missingSkills: Array.isArray(parsed.missingSkills) ? parsed.missingSkills : [],
      proTip: parsed.proTip || 'Review your resume for clarity, keywords, and formatting improvements.',
      summary: parsed.summary || parsedResume.summary || 'No summary available.',
      suggestions: Array.isArray(parsed.suggestions) ? parsed.suggestions : [],
      candidateName: parsed.candidateName || parsedResume.name || 'Unknown Candidate',
      experience: Array.isArray(parsed.experience) ? parsed.experience : (parsedResume.experience || []),
      education: Array.isArray(parsed.education) ? parsed.education : (parsedResume.education || []),
      contactInfo: {
        email: parsed.email || parsedResume.email,
        phone: parsed.phone || parsedResume.phone,
        linkedin: parsed.linkedin || parsedResume.linkedin,
        github: parsed.github || parsedResume.github,
        location: parsed.location || parsedResume.location
      }
    };
  } catch (error) {
    console.error('performAIAnalysis error:', error.message);
    // Return a fallback response instead of throwing
    return {
      matchScore: 0,
      scoreLabel: 'Analysis Error',
      keywordMatch: 0,
      clarityAndImpact: 0,
      formatting: 0,
      atsCompatibility: 0,
      skillsFound: [],
      missingSkills: [],
      proTip: `Error during analysis: ${error.message}. Please check your Anthropic API key in backend/.env`,
      summary: parsedResume.summary || 'Analysis unavailable',
      suggestions: ['Please verify your ANTHROPIC_API_KEY is set correctly in backend/.env'],
      candidateName: parsedResume.name || 'Unknown',
    };
  }
}

// Calculate match score with improved algorithm
function calculateMatchScore(resumeText, jobDescription) {
  const resumeLower = resumeText.toLowerCase();
  const jobLower = jobDescription.toLowerCase();

  // Extract important keywords from job description (2+ letter words)
  const jobWords = jobLower.match(/\b[a-z]{2,}\b/g) || [];
  const jobSet = new Set(jobWords);

  // Count matched words
  const resumeWords = resumeLower.match(/\b[a-z]{2,}\b/g) || [];
  const matchedWords = resumeWords.filter(word => jobSet.has(word));

  // Calculate base score
  let score = Math.min(100, Math.round((matchedWords.length / jobSet.size) * 100));

  // Bonus for exact phrase matches (2+ word phrases)
  const jobPhrases = jobLower.match(/\b[a-z]+\s+[a-z]+\b/g) || [];
  let phraseMatches = 0;
  for (const phrase of jobPhrases) {
    if (resumeLower.includes(phrase)) {
      phraseMatches++;
    }
  }
  score += Math.min(10, phraseMatches * 2);

  // Bonus for skill-specific keywords
  const skillKeywords = [
    'javascript', 'react', 'node', 'python', 'aws', 'docker',
    'typescript', 'graphql', 'kubernetes', 'ci/cd', 'agile',
    'scrum', 'leadership', 'communication', 'teamwork', 'sql',
    'mongodb', 'postgresql', 'redis', 'git', 'rest', 'api'
  ];
  const matchedSkills = skillKeywords.filter(skill =>
    jobLower.includes(skill) && resumeLower.includes(skill)
  );
  score += Math.min(15, matchedSkills.length * 3);

  // Normalize score
  return Math.max(30, Math.min(100, score));
}

// Extract missing keywords from job description
function extractMissingKeywords(resumeText, jobDescription) {
  const resumeLower = resumeText.toLowerCase();
  const jobLower = jobDescription.toLowerCase();

  // Extract keywords from job description
  const jobWords = jobLower.match(/\b[a-z]{3,}\b/g) || [];
  const jobSet = new Set(jobWords);

  // Filter out common words
  const commonWords = new Set([
    'the', 'and', 'for', 'are', 'but', 'not', 'you', 'all', 'can', 'had',
    'her', 'was', 'one', 'our', 'out', 'has', 'have', 'been', 'will',
    'with', 'this', 'that', 'from', 'they', 'would', 'there', 'their',
    'what', 'about', 'which', 'when', 'make', 'like', 'into', 'year',
    'your', 'just', 'over', 'also', 'such', 'because', 'these', 'first',
    'use', 'most', 'people', 'work', 'team', 'looking', 'join', 'role',
    'position', 'company', 'experience', 'skills', 'ability', 'strong'
  ]);

  // Find missing important keywords
  const missingKeywords = [];
  for (const word of jobSet) {
    if (!commonWords.has(word) && !resumeLower.includes(word)) {
      missingKeywords.push(word);
    }
  }

  // Prioritize technical terms and skills
  const technicalTerms = missingKeywords.filter(word =>
    /javascript|react|node|python|aws|docker|typescript|graphql|kubernetes|sql|mongodb|postgresql|redis|git|rest|api|java|c\+\+|c#|\.net|spring|django|flask|angular|vue|next\.js|tailwind|css|html|linux|bash|shell|devops|ci\/cd|agile|scrum|jira|confluence|slack|trello|github|gitlab|bitbucket|jenkins|circleci|travisci|terraform|ansible|k8s|microservices|serverless|graphql|restful|api|webhook|oauth|jwt|json|xml|yaml|toml|docker|kubernetes|helm|nginx|apache|nginx|redis|memcached|elasticsearch|kibana|logstash|prometheus|grafana|datadog|newrelic|sentry|rollbar|bugsnag|sentry|rollbar|bugsnag/i.test(word)
  );

  // Return top 5 missing keywords, prioritizing technical terms
  return [...technicalTerms.slice(0, 3), ...missingKeywords.filter(w => !technicalTerms.includes(w)).slice(0, 2)].slice(0, 5);
}

// Generate contextual suggestions based on score and missing keywords
function generateSuggestions(score, missingKeywords) {
  const suggestions = [];

  // Score-based suggestions
  if (score < 40) {
    suggestions.push('Your resume needs significant improvement to match this job description');
    suggestions.push('Consider completely restructuring your resume to highlight relevant experience');
  } else if (score < 60) {
    suggestions.push('Add more relevant keywords from the job description to improve your match');
    suggestions.push('Focus on highlighting skills and experience directly related to this role');
  } else if (score < 80) {
    suggestions.push('You have a good foundation, but could improve with more specific details');
    suggestions.push('Add quantifiable achievements and metrics to demonstrate impact');
  } else {
    suggestions.push('Your resume is well-matched to this job description');
    suggestions.push('Consider adding a few more specific keywords to reach 100% match');
  }

  // Keyword-based suggestions
  if (missingKeywords.length > 0) {
    const topMissing = missingKeywords.slice(0, 3);
    suggestions.push(`Consider adding these skills: ${topMissing.join(', ')}`);
  }

  // General improvement suggestions
  suggestions.push('Quantify your achievements with specific metrics (e.g., "Increased sales by 25%")');
  suggestions.push('Use action verbs at the beginning of bullet points (e.g., "Developed", "Implemented", "Led")');
  suggestions.push('Tailor your summary to specifically address the job requirements');
  suggestions.push('Include relevant certifications and training programs');

  return suggestions;
}

// Score resume based on parsed content
function scoreResume(parsed) {
  let score = 50; // Base score

  // Skills bonus
  if (parsed.skills && parsed.skills.length > 0) {
    score += Math.min(30, parsed.skills.length * 3);
  }

  // Experience bonus
  if (parsed.experience && parsed.experience.length > 0) {
    score += Math.min(10, parsed.experience.length * 2);
  }

  // Contact info bonus
  if (parsed.email && parsed.email !== 'Not found') score += 5;
  if (parsed.phone && parsed.phone !== 'Not found') score += 5;

  return Math.min(100, score);
}

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: err.message || 'Something went wrong!' });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📁 Upload directory: ${path.join(__dirname, '../uploads')}`);
});

export default app;

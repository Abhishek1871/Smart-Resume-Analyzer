/**
 * Resume Analysis Service
 * Analyzes resume text and generates ATS scores, skills, keywords, and suggestions
 * Can work with or without external AI API
 */

// Common tech skills for detection
const COMMON_SKILLS = [
  // Programming Languages
  'JavaScript', 'TypeScript', 'Python', 'Java', 'C++', 'C#', 'C', 'Ruby', 'Go', 'Rust',
  'Swift', 'Kotlin', 'PHP', 'Perl', 'R', 'MATLAB', 'Scala', 'Groovy', 'Dart',
  // Frontend
  'React', 'React.js', 'Vue', 'Vue.js', 'Angular', 'Svelte', 'Next.js', 'Nuxt.js',
  'HTML', 'CSS', 'Sass', 'SCSS', 'LESS', 'Bootstrap', 'Tailwind CSS', 'Material UI',
  'Redux', 'MobX', 'jQuery', 'Webpack', 'Vite', 'Gatsby', 'Storybook',
  // Backend
  'Node.js', 'Node', 'Express', 'Express.js', 'NestJS', 'Django', 'Flask', 'FastAPI',
  'Spring Boot', 'Spring', 'Ruby on Rails', 'Laravel', 'ASP.NET', 'GraphQL',
  'REST API', 'SOAP', 'gRPC', 'WebSocket', 'Socket.io',
  // Databases
  'MongoDB', 'PostgreSQL', 'MySQL', 'SQLite', 'Redis', 'Elasticsearch', 'DynamoDB',
  'Cassandra', 'CouchDB', 'Firebase', 'Supabase', 'Prisma', 'TypeORM', 'Sequelize',
  'Mongoose', 'SQL', 'NoSQL', 'Oracle', 'Microsoft SQL Server',
  // Cloud & DevOps
  'AWS', 'Amazon Web Services', 'Azure', 'Google Cloud', 'GCP', 'Firebase',
  'Docker', 'Kubernetes', 'K8s', 'Jenkins', 'GitLab CI', 'GitHub Actions',
  'Terraform', 'Ansible', 'Puppet', 'Chef', 'CircleCI', 'Travis CI',
  'NGINX', 'Apache', 'Linux', 'Ubuntu', 'CentOS', 'Bash', 'Shell Scripting',
  // Mobile
  'React Native', 'Flutter', 'iOS', 'Android', 'Xamarin', 'Ionic', 'Cordova',
  // Testing
  'Jest', 'Mocha', 'Cypress', 'Selenium', 'Playwright', 'JUnit', 'Testing Library',
  'Enzyme', 'Karma', 'Jasmine', 'Cucumber', 'Postman', 'JUnit', 'Mockito',
  // Tools & Platforms
  'Git', 'GitHub', 'GitLab', 'Bitbucket', 'Jira', 'Confluence', 'Slack',
  'Figma', 'Adobe XD', 'Sketch', 'Photoshop', 'Illustrator', 'InDesign',
  // AI/ML/Data
  'TensorFlow', 'PyTorch', 'Keras', 'Scikit-learn', 'Pandas', 'NumPy',
  'Machine Learning', 'Deep Learning', 'Neural Networks', 'Computer Vision',
  'NLP', 'Natural Language Processing', 'Data Science', 'Data Analysis',
  'Big Data', 'Hadoop', 'Spark', 'Kafka', 'Airflow', 'Tableau', 'Power BI',
  // Business & Management (MBA)
  'Marketing', 'Finance', 'Operations', 'Human Resources', 'HR', 'Business Strategy',
  'Consulting', 'Business Development', 'Financial Modeling', 'Market Research',
  'Supply Chain', 'Stakeholder Management', 'Strategic Planning', 'Risk Management',
  'Corporate Finance', 'Sales Strategy', 'Public Relations', 'Customer Relationship Management', 'CRM',
  // Computer Applications (MCA)
  'Software Engineering', 'System Analysis', 'Software Testing', 'Network Administration',
  'IT Consulting', 'Advanced Java', 'Mainframe', 'System Design', 'Enterprise Architecture',
  // Technical & Diploma
  'Maintenance', 'Troubleshooting', 'Site Supervision', 'Technical Support', 'CAD',
  'AutoCAD', 'SolidWorks', 'PLC Programming', 'Industrial Automation', 'Site Engineering',
  'Quality Control', 'Inventory Management',
  // Soft Skills
  'Leadership', 'Communication', 'Teamwork', 'Problem Solving', 'Critical Thinking',
  'Time Management', 'Project Management', 'Agile', 'Scrum', 'Kanban',
  'Mentoring', 'Collaboration', 'Presentation', 'Negotiation'
];

// Keywords commonly expected in resumes
const ATS_KEYWORDS = [
  'experience', 'skills', 'education', 'projects', 'certifications',
  'achievements', 'accomplishments', 'results', 'improved', 'increased',
  'decreased', 'reduced', 'optimized', 'developed', 'created', 'built',
  'implemented', 'designed', 'managed', 'led', 'coordinated', 'delivered',
  'years of experience', 'bachelor', 'master', 'degree', 'certified'
];

/**
 * Parse resume text to extract structured information
 * @param {string} text - Resume text content
 * @returns {Object} Parsed resume data
 */
export const parseResume = (text) => {
  const normalizedText = text.toLowerCase();
  const lines = text.split(/\n/).map(line => line.trim()).filter(line => line.length > 0);

  // Extract contact information
  const emailMatch = text.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
  const phoneMatch = text.match(/(?:\+?\d{1,3}[-\s]?)?\(?\d{3}\)?[-\s]?\d{3}[-\s]?\d{4}/);
  const linkedinMatch = text.match(/(?:https?:\/\/)?(?:www\.)?linkedin\.com\/[^\s]+/i);
  const githubMatch = text.match(/(?:https?:\/\/)?(?:www\.)?github\.com\/[^\s]+/i);

  // Extract location
  const locationPatterns = [
    /(?:Location|Address|City|Based in)[:\s]*([^\n]+)/i,
    /([A-Z][a-z]+(?:\s[A-Z][a-z]+)?,\s*[A-Z]{2}(?:\s+\d{5})?)/,
    /([A-Z][a-z]+(?:\s[A-Z][a-z]+)?,\s*[A-Z][a-z]+(?:\s[A-Z][a-z]+)?)/,
  ];
  let location = null;
  for (const pattern of locationPatterns) {
    const match = text.match(pattern);
    if (match) {
      location = (match[1] || match[0]).trim();
      if (location.length < 50 && !location.includes('@') && !location.includes('http')) break;
      location = null;
    }
  }

  // Extract name (usually in first few lines)
  let name = null;
  for (const line of lines.slice(0, 5)) {
    if (line.includes('@') || line.includes('http') || /^\d/.test(line) || line.includes('|')) continue;
    const words = line.split(/\s+/);
    if (words.length >= 2 && words.length <= 4) {
      const isProperName = words.every(word =>
        /^[A-Z][a-zA-Z'-]+$/.test(word)
      );
      if (isProperName) {
        name = line;
        break;
      }
    }
  }
  if (!name) {
    for (const line of lines.slice(0, 3)) {
      if (line.includes('@') || line.includes('http') || /^\d/.test(line)) continue;
      const words = line.split(/\s+/).filter(w => w.length > 1);
      if (words.length >= 2 && words.length <= 5 && line.length < 40) {
        name = line;
        break;
      }
    }
  }

  // Extract skills
  const foundSkills = COMMON_SKILLS.filter(skill => {
    const regex = new RegExp(`\\b${skill.replace(/[.*+?^${}()|[\]\\]/g, '\\$\u0026').replace(/\s+/g, '\\s+')}\\b`, 'i');
    return regex.test(text);
  });
  const uniqueSkills = [...new Set(foundSkills.map(s => s.trim()))];

  // Dynamic top skills based on detected domain to avoid CS bias
  let topSkills = ['TypeScript', 'React', 'Node.js', 'Python', 'AWS', 'Docker', 'GraphQL', 'Kubernetes'];

  if (normalizedText.includes('mba') || normalizedText.includes('management') || normalizedText.includes('business')) {
    topSkills = ['Business Analysis', 'Marketing Strategy', 'Financial Modeling', 'Project Management', 'Agile', 'CRM', 'Data Analysis', 'Leadership'];
  } else if (normalizedText.includes('diploma') || normalizedText.includes('polytechnic') || normalizedText.includes('mechanical')) {
    topSkills = ['AutoCAD', 'Troubleshooting', 'Maintenance', 'Technical Support', 'Quality Control', 'PLC Programming', 'Safety Management', 'Industrial Automation'];
  } else if (normalizedText.includes('mca') || normalizedText.includes('computer applications')) {
    topSkills = ['Java', 'Software Engineering', 'Database Management', 'Algorithms', 'Web Technologies', 'Software Testing', 'Cloud Computing', 'System Analysis'];
  }

  const missingSkills = topSkills.filter(skill =>
    !uniqueSkills.some(found => found.toLowerCase() === skill.toLowerCase())
  );

  // Extract structured education
  const education = parseEducation(text, lines);

  // Extract structured experience
  const experience = parseExperience(text, lines);

  // Extract summary section
  const summarySection = extractSection(text, [
    'summary', 'professional summary', 'profile', 'about me', 'objective', 'career objective'
  ], [
    'experience', 'education', 'skills', 'work'
  ]);

  // Calculate ATS keyword presence
  const atsKeywordMatches = ATS_KEYWORDS.filter(keyword =>
    normalizedText.includes(keyword.toLowerCase())
  );

  return {
    name,
    email: emailMatch ? emailMatch[0] : null,
    phone: phoneMatch ? phoneMatch[0] : null,
    linkedin: linkedinMatch ? linkedinMatch[0] : null,
    github: githubMatch ? githubMatch[0] : null,
    location,
    skills: uniqueSkills,
    missingSkills,
    education,
    experience,
    summary: summarySection,
    atsKeywords: {
      found: atsKeywordMatches,
      count: atsKeywordMatches.length,
      total: ATS_KEYWORDS.length
    },
    contactInfo: {
      email: emailMatch ? emailMatch[0] : null,
      phone: phoneMatch ? phoneMatch[0] : null,
      linkedin: linkedinMatch ? linkedinMatch[0] : null,
      github: githubMatch ? githubMatch[0] : null,
      location,
      hasEmail: !!emailMatch,
      hasPhone: !!phoneMatch,
      hasLinkedIn: !!linkedinMatch,
      hasGitHub: !!githubMatch
    }
  };
};

/**
 * Parse education entries into structured objects
 */
function parseEducation(text, lines) {
  const education = [];
  const degreePatterns = [
    /(?:Bachelor|B\.?S\.?|B\.?A\.?|B\.?E\.?|B\.?Tech|B\.?Com|B\.?Sc)/i,
    /(?:Master|M\.?S\.?|M\.?A\.?|M\.?E\.?|M\.?Tech|M\.?Com|M\.?Sc|MBA)/i,
    /(?:Ph\.?D\.?|Doctorate|Doctor of)/i,
    /(?:Diploma|Associate|Certificate)/i,
  ];

  const sectionText = extractSection(text, [
    'education', 'academic', 'qualification', 'academics'
  ], [
    'experience', 'work', 'skills', 'projects', 'certifications', 'awards', 'publications'
  ]);

  const eduLines = sectionText ? sectionText.split('\n').map(l => l.trim()).filter(l => l.length > 0) : [];

  if (eduLines.length > 0) {
    let current = null;
    for (const line of eduLines) {
      const hasDegree = degreePatterns.some(p => p.test(line));
      const hasInstitution = /(?:university|college|institute|school|academy)/i.test(line);
      const yearMatch = line.match(/(?:19|20)\d{2}(?:\s*[-–—]\s*(?:(?:19|20)\d{2}|present|current))?/i);

      if (hasDegree || hasInstitution) {
        if (current && (current.institution || current.degree)) {
          education.push(current);
        }
        current = { institution: '', degree: '', year: '' };

        if (hasInstitution && !hasDegree) {
          current.institution = line.replace(/\s*[-–—|,]\s*(?:19|20)\d{2}.*$/, '').trim();
        } else if (hasDegree) {
          current.degree = line.replace(/\s*[-–—|,]\s*(?:19|20)\d{2}.*$/, '').trim();
        }
        if (yearMatch) current.year = yearMatch[0];
      } else if (current) {
        if (!current.institution && hasInstitution) {
          current.institution = line.replace(/\s*[-–—|,]\s*(?:19|20)\d{2}.*$/, '').trim();
        } else if (!current.degree && line.length > 3 && line.length < 100) {
          if (/(?:in|of|major|minor|concentration|specialization|gpa|cgpa|\d\.\d)/i.test(line)) {
            current.degree = current.degree ? current.degree + ' - ' + line : line;
          }
        }
        if (!current.year && yearMatch) current.year = yearMatch[0];
      }
    }
    if (current && (current.institution || current.degree)) {
      education.push(current);
    }
  }

  if (education.length === 0) {
    const allDegreePattern = /(?:Bachelor|B\.?S\.?|B\.?A\.?|B\.?E\.?|B\.?Tech|Master|M\.?S\.?|M\.?A\.?|M\.?Tech|MBA|Ph\.?D\.?|Diploma|Associate)[^\n]*/gi;
    const matches = text.match(allDegreePattern) || [];
    for (const match of matches.slice(0, 4)) {
      const yearMatch = match.match(/(?:19|20)\d{2}(?:\s*[-–—]\s*(?:(?:19|20)\d{2}|present|current))?/i);
      const instMatch = match.match(/(?:at|from|,)\s*([^,\n]+(?:University|College|Institute|School|Academy)[^,\n]*)/i);
      education.push({
        institution: instMatch ? instMatch[1].trim() : '',
        degree: match.replace(/\s*[-–—|,]\s*(?:19|20)\d{2}.*$/, '').trim(),
        year: yearMatch ? yearMatch[0] : '',
      });
    }
  }

  return education.slice(0, 5);
}

/**
 * Parse experience entries into structured objects
 */
function parseExperience(text, lines) {
  const experience = [];

  const sectionText = extractSection(text, [
    'experience', 'work experience', 'professional experience',
    'employment history', 'career history', 'work history'
  ], [
    'education', 'skills', 'projects', 'certifications', 'awards', 'publications', 'interests', 'hobbies', 'references'
  ]);

  if (!sectionText || sectionText.length < 20) return experience;

  const expLines = sectionText.split('\n').map(l => l.trim()).filter(l => l.length > 0);

  const rolePatterns = [
    /^(.+?)\s*[-–—|@]\s*(.+?)(?:\s*[-–—|]\s*((?:(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.?\s*(?:19|20)\d{2}|(?:19|20)\d{2}).*))?$/i,
    /^((?:Senior|Junior|Lead|Staff|Principal|Chief|Head|Associate|Assistant)?\s*[A-Z][a-zA-Z\s&/]+(?:Engineer|Developer|Manager|Designer|Analyst|Architect|Consultant|Specialist|Director|Coordinator|Administrator|Intern|Officer|Executive|Scientist))/i,
  ];

  const datePattern = /(?:(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.?\s*(?:19|20)\d{2}|(?:19|20)\d{2})\s*[-–—to]+\s*(?:(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.?\s*(?:19|20)\d{2}|(?:19|20)\d{2}|[Pp]resent|[Cc]urrent)/i;

  let current = null;

  for (let i = 0; i < expLines.length; i++) {
    const line = expLines[i];
    const dateMatch = line.match(datePattern);
    const isRole = rolePatterns[1].test(line);
    const combinedMatch = line.match(rolePatterns[0]);

    const isNewEntry = (isRole && line.length < 80) || (combinedMatch && combinedMatch[2]) || (dateMatch && line.length < 100 && !line.startsWith('•') && !line.startsWith('-') && !line.startsWith('*'));

    if (isNewEntry) {
      if (current && current.role) {
        experience.push(current);
      }
      current = { role: '', company: '', duration: '', description: '' };

      if (combinedMatch && combinedMatch[2]) {
        current.role = combinedMatch[1].trim();
        current.company = combinedMatch[2].replace(/[-–—|,]\s*((?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec).*|(?:19|20)\d{2}.*)$/i, '').trim();
        if (combinedMatch[3]) current.duration = combinedMatch[3].trim();
      } else if (isRole) {
        current.role = line.replace(/\s*[-–—|,]\s*((?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec).*|(?:19|20)\d{2}.*)$/i, '').trim();
      }

      if (dateMatch && !current.duration) {
        current.duration = dateMatch[0];
      }

      if (!current.company && i + 1 < expLines.length) {
        const nextLine = expLines[i + 1];
        if (!rolePatterns[1].test(nextLine) && !nextLine.startsWith('•') && !nextLine.startsWith('-') && !nextLine.startsWith('*') && nextLine.length < 60) {
          const nextDate = nextLine.match(datePattern);
          if (nextDate) {
            current.company = nextLine.replace(datePattern, '').replace(/[-–—|,]\s*$/, '').trim();
            if (!current.duration) current.duration = nextDate[0];
          } else if (/(?:Inc|LLC|Ltd|Corp|Company|Co\.|Group|Technologies|Solutions|Labs|Studio|Agency)/i.test(nextLine) || (nextLine.length < 50 && !nextLine.startsWith('•'))) {
            current.company = nextLine.trim();
          }
        }
      }
    } else if (current) {
      if (line.startsWith('•') || line.startsWith('-') || line.startsWith('*') || line.startsWith('–')) {
        const bullet = line.replace(/^[•\-*–]\s*/, '').trim();
        if (bullet.length > 5) {
          current.description = current.description
            ? current.description + ' | ' + bullet
            : bullet;
        }
      } else if (!current.company && !dateMatch && line.length < 60 && line.length > 2) {
        current.company = line;
      } else if (line.length > 15 && !dateMatch) {
        current.description = current.description
          ? current.description + ' | ' + line
          : line;
      }
    }
  }

  if (current && current.role) {
    experience.push(current);
  }

  return experience.slice(0, 10);
}

/**
 * Extract a section from resume text
 * @param {string} text - Full resume text
 * @param {string[]} sectionHeaders - Possible section header names
 * @param {string[]} nextSectionHeaders - Headers that indicate end of section
 * @returns {string} Extracted section text
 */
function extractSection(text, sectionHeaders, nextSectionHeaders) {
  const lines = text.split(/\n/);
  let startIndex = -1;
  let endIndex = lines.length;

  // Find start of section
  for (let i = 0; i < lines.length; i++) {
    const normalizedLine = lines[i].toLowerCase().trim();
    if (sectionHeaders.some(header =>
      normalizedLine === header ||
      normalizedLine.includes(header) && normalizedLine.length < header.length + 5
    )) {
      startIndex = i + 1;
      break;
    }
  }

  if (startIndex === -1) return '';

  // Find end of section
  for (let i = startIndex; i < lines.length; i++) {
    const normalizedLine = lines[i].toLowerCase().trim();
    if (nextSectionHeaders.some(header =>
      normalizedLine === header ||
      (normalizedLine.includes(header) && normalizedLine.length < header.length + 5)
    )) {
      endIndex = i;
      break;
    }
  }

  return lines.slice(startIndex, endIndex).join('\n').trim();
}

/**
 * Calculate ATS scores for different categories
 * @param {Object} parsed - Parsed resume data
 * @returns {Object} Scores for different categories
 */
export const calculateATSScores = (parsed) => {
  // Keyword Match Score (0-100)
  const keywordScore = Math.min(100, Math.round(
    (parsed.atsKeywords.count / Math.max(1, parsed.atsKeywords.total)) * 100 * 2.5
  ));

  // Formatting Score (0-100)
  let formattingScore = 70; // Base score
  if (parsed.contactInfo.hasEmail) formattingScore += 5;
  if (parsed.contactInfo.hasPhone) formattingScore += 5;
  if (parsed.contactInfo.hasLinkedIn) formattingScore += 5;
  if (parsed.contactInfo.hasGitHub) formattingScore += 5;
  if (parsed.skills.length >= 5) formattingScore += 10;

  // ATS Compatibility Score (0-100)
  let atsScore = 60; // Base score
  if (parsed.atsKeywords.count >= 10) atsScore += 20;
  else if (parsed.atsKeywords.count >= 5) atsScore += 10;
  if (parsed.skills.length >= 8) atsScore += 10;
  if (parsed.education.length > 0) atsScore += 10;

  // Clarity & Impact Score (0-100)
  let clarityScore = 65; // Base score
  if (parsed.summary && parsed.summary.length > 100) clarityScore += 15;
  if (parsed.experience && parsed.experience.length > 200) clarityScore += 10;
  if (parsed.skills.length >= 10) clarityScore += 10;

  return {
    keywordMatch: Math.min(100, keywordScore),
    formatting: Math.min(100, formattingScore),
    atsCompatibility: Math.min(100, atsScore),
    clarityAndImpact: Math.min(100, clarityScore)
  };
};

/**
 * Generate improvement suggestions based on analysis
 * @param {Object} parsed - Parsed resume data
 * @param {Object} scores - ATS scores
 * @returns {Array} Suggestions with priority
 */
export const generateSuggestions = (parsed, scores) => {
  const suggestions = [];

  // Contact info suggestions
  if (!parsed.contactInfo.hasLinkedIn) {
    suggestions.push({
      title: 'Add LinkedIn Profile',
      description: 'Including a LinkedIn profile helps recruiters verify your professional background and increases credibility.',
      priority: 'medium'
    });
  }

  if (!parsed.contactInfo.hasGitHub && parsed.skills.some(s =>
    ['JavaScript', 'Python', 'Java', 'React', 'Node.js'].includes(s)
  )) {
    suggestions.push({
      title: 'Add GitHub Portfolio',
      description: 'As a developer, showcasing your code on GitHub demonstrates practical skills and project experience.',
      priority: 'medium'
    });
  }

  // Skills suggestions
  if (parsed.skills.length < 5) {
    suggestions.push({
      title: 'Expand Skills Section',
      description: `Only ${parsed.skills.length} skills detected. Add more relevant technical and soft skills to improve ATS matching.`,
      priority: 'high'
    });
  }

  if (parsed.missingSkills.length > 0) {
    suggestions.push({
      title: 'Add In-Demand Skills',
      description: `Consider learning or featuring: ${parsed.missingSkills.slice(0, 3).join(', ')}. These are highly sought after in current job market.`,
      priority: 'medium'
    });
  }

  // Content suggestions
  if (!parsed.summary || parsed.summary.length < 50) {
    suggestions.push({
      title: 'Add Professional Summary',
      description: 'A compelling 2-3 sentence summary at the top helps recruiters quickly understand your value proposition.',
      priority: 'high'
    });
  }

  if (scores.clarityAndImpact < 70) {
    suggestions.push({
      title: 'Quantify Achievements',
      description: 'Replace generic statements with specific metrics (e.g., "Increased performance by 40%" instead of "Improved performance").',
      priority: 'high'
    });
  }

  // ATS suggestions
  if (scores.atsCompatibility < 75) {
    suggestions.push({
      title: 'Optimize for ATS',
      description: 'Use standard section headers ("Experience", "Education", "Skills") and avoid tables, headers/footers, or images that ATS may not parse.',
      priority: 'high'
    });
  }

  if (parsed.atsKeywords.count < 8) {
    suggestions.push({
      title: 'Use Action Verbs',
      description: 'Start bullet points with strong action verbs like "Developed", "Implemented", "Led", "Created" to showcase impact.',
      priority: 'medium'
    });
  }

  // Experience suggestions
  if (!parsed.experience || parsed.experience.length < 100) {
    suggestions.push({
      title: 'Expand Experience Details',
      description: 'Add more detail about your responsibilities and achievements. Aim for 3-5 bullet points per role with specific outcomes.',
      priority: 'medium'
    });
  }

  return suggestions;
};

/**
 * Get score label based on overall score
 * @param {number} score - Overall score (0-100)
 * @returns {string} Score label
 */
export const getScoreLabel = (score) => {
  if (score >= 90) return 'Excellent';
  if (score >= 80) return 'Very Good';
  if (score >= 70) return 'Good';
  if (score >= 60) return 'Average';
  if (score >= 50) return 'Needs Improvement';
  return 'Significant Improvement Needed';
};

/**
 * Get professional tip based on analysis
 * @param {Object} parsed - Parsed resume data
 * @returns {string} Professional tip
 */
export const getProTip = (parsed) => {
  if (parsed.skills.length < 5) {
    return 'Focus on adding more relevant skills and quantifying your achievements with specific metrics to stand out.';
  }
  if (!parsed.summary) {
    return 'Add a strong professional summary at the top of your resume to immediately communicate your value to recruiters.';
  }
  if (!parsed.contactInfo.hasLinkedIn) {
    return 'Adding your LinkedIn profile increases credibility and gives recruiters more context about your professional background.';
  }
  return 'Tailor your resume for each job application by matching keywords from the job description. This significantly improves ATS matching.';
};

/**
 * Main analysis function - analyzes resume text and returns complete analysis
 * @param {string} text - Extracted resume text
 * @param {Object} options - Analysis options
 * @returns {Object} Complete analysis result
 */
export const analyzeResume = async (text, options = {}) => {
  try {
    console.log('Starting resume analysis...');

    // Validate input
    if (!text || typeof text !== 'string') {
      throw new Error('Valid resume text is required for analysis');
    }

    const trimmedText = text.trim();
    if (trimmedText.length < 100) {
      throw new Error('Resume text is too short. Please provide a complete resume.');
    }

    // Parse the resume
    const parsed = parseResume(trimmedText);
    console.log('Resume parsed:', { name: parsed.name, skills: parsed.skills.length });

    // Calculate scores
    const scores = calculateATSScores(parsed);

    // Calculate overall score (weighted average)
    const overallScore = Math.round(
      (scores.keywordMatch * 0.25) +
      (scores.formatting * 0.25) +
      (scores.atsCompatibility * 0.25) +
      (scores.clarityAndImpact * 0.25)
    );

    // Generate suggestions
    const suggestions = generateSuggestions(parsed, scores);

    // Build result
    const result = {
      matchScore: overallScore,
      scoreLabel: getScoreLabel(overallScore),
      candidateName: parsed.name || 'Unknown Candidate',
      summary: parsed.summary || 'No professional summary detected.',
      ...scores,
      skillsFound: parsed.skills.slice(0, 20),
      missingSkills: parsed.missingSkills.slice(0, 8),
      suggestions: suggestions.map(s => ({
        title: s.title,
        description: s.description,
        priority: s.priority
      })),
      proTip: getProTip(parsed),
      experience: parsed.experience || [],
      education: parsed.education || [],
      contactInfo: {
        email: parsed.email,
        phone: parsed.phone,
        linkedin: parsed.linkedin,
        github: parsed.github,
        location: parsed.location
      },
      parsedResume: parsed
    };

    console.log('Analysis complete:', { score: overallScore, skills: result.skillsFound.length, experience: result.experience.length, education: result.education.length });

    return result;
  } catch (error) {
    console.error('analyzeResume error:', error);
    throw error;
  }
};

/**
 * Simulate AI analysis (fallback when no API key available)
 * This provides realistic analysis without external API calls
 * @param {string} text - Resume text
 * @returns {Promise<Object>} Simulated AI analysis result
 */
export const simulateAIAnalysis = async (text) => {
  // Add a small delay to simulate processing
  await new Promise(resolve => setTimeout(resolve, 500));
  return analyzeResume(text);
};

export default {
  analyzeResume,
  simulateAIAnalysis,
  parseResume,
  calculateATSScores,
  generateSuggestions,
  getScoreLabel,
  getProTip
};

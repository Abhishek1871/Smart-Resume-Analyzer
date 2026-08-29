/**
 * Cover Letter Generator
 * Generates professional cover letters based on resume content
 */

// Industry-specific templates and phrases
const INDUSTRY_TEMPLATES = {
  tech: {
    opening: [
      "I am excited to apply for the {position} position at {company}. With my background in {skills} and passion for building innovative solutions, I am confident I can contribute to your team.",
      "I am writing to express my strong interest in the {position} role at {company}. My experience with {skills} has prepared me to make an immediate impact on your development team.",
      "As a {role} with expertise in {skills}, I was thrilled to discover the {position} opportunity at {company}. I am eager to bring my technical skills and creative problem-solving to your organization."
    ],
    body: [
      "In my previous roles, I have successfully {achievement}. My technical proficiency in {skills} has enabled me to {impact}. I am particularly drawn to {company} because of {companyReason}.",
      "Throughout my career, I have demonstrated expertise in {skills}. I recently {achievement}, which resulted in {impact}. I am excited about the opportunity to bring this experience to {company}.",
      "My background includes extensive experience with {skills}. I have a proven track record of {achievement}, consistently delivering {impact}. I believe my skills align perfectly with {company}'s mission."
    ],
    closing: [
      "Thank you for considering my application. I would welcome the opportunity to discuss how my skills in {skills} can contribute to {company}'s continued success. I look forward to hearing from you.",
      "I am excited about the possibility of joining {company} and would love to discuss how my background in {skills} can help drive your team's objectives. Thank you for your time and consideration.",
      "Thank you for reviewing my application. I am eager to learn more about this opportunity and discuss how my experience with {skills} can benefit {company}. I look forward to connecting with you."
    ]
  },
  general: {
    opening: [
      "I am writing to express my interest in the {position} position at {company}. With my background and skills, I am confident in my ability to contribute effectively to your team.",
      "I was excited to discover the {position} opening at {company}. My experience and qualifications make me a strong candidate for this role.",
      "I am applying for the {position} position at {company}. I believe my skills and experience align well with the requirements of this role."
    ],
    body: [
      "In my current and previous roles, I have developed strong skills in {skills}. I have consistently demonstrated the ability to {achievement}, resulting in {impact}.",
      "My professional experience has equipped me with expertise in {skills}. I have successfully {achievement}, which has prepared me to excel in the {position} role.",
      "Throughout my career, I have honed my abilities in {skills}. My experience includes {achievement}, demonstrating my capacity to deliver {impact}."
    ],
    closing: [
      "Thank you for considering my application. I would welcome the opportunity to discuss how my skills and experience can contribute to {company}. I look forward to hearing from you.",
      "I am excited about the possibility of joining {company} and would appreciate the opportunity to discuss my qualifications further. Thank you for your consideration.",
      "Thank you for reviewing my application. I look forward to the opportunity to speak with you about how I can contribute to {company}'s success."
    ]
  }
};

// Generic achievements for different skill levels
const ACHIEVEMENTS = {
  junior: [
    "developed web applications using modern frameworks",
    "collaborated with cross-functional teams on various projects",
    "implemented responsive designs that improved user experience",
    "contributed to code reviews and maintained code quality",
    "learned new technologies quickly and applied them effectively"
  ],
  mid: [
    "led the development of key features that increased user engagement by 25%",
    "optimized application performance, reducing load times by 40%",
    "mentored junior developers and conducted technical training sessions",
    "implemented automated testing that reduced bug reports by 30%",
    "architected scalable solutions that supported 100K+ users"
  ],
  senior: [
    "architected and deployed enterprise-scale applications serving millions of users",
    "led engineering teams of 10+ developers, improving delivery speed by 50%",
    "drove technical strategy and technology adoption decisions",
    "established engineering best practices and CI/CD pipelines",
    "collaborated with C-level executives on product roadmap and technical vision"
  ]
};

const IMPACTS = [
  "significantly improving team productivity and code quality",
  "delivering projects on time and exceeding stakeholder expectations",
  "creating seamless user experiences that increased customer satisfaction",
  "reducing technical debt and improving system maintainability",
  "driving innovation and technical excellence within the organization"
];

const COMPANY_REASONS = [
  "your commitment to innovation and cutting-edge technology",
  "the opportunity to work on products that impact millions of users",
  "your company's culture of continuous learning and growth",
  "the challenging technical problems your team is solving",
  "your mission to transform the industry through technology"
];

/**
 * Detect skill level based on experience
 * @param {string} text - Resume text
 * @param {Array} skills - Detected skills
 * @returns {string} 'junior', 'mid', or 'senior'
 */
const detectSkillLevel = (text, skills) => {
  const text_lower = text.toLowerCase();

  // Senior indicators
  if (text_lower.includes('lead') || text_lower.includes('architect') ||
      text_lower.includes('principal') || text_lower.includes('manager') ||
      text_lower.includes('10+ years') || text_lower.includes('15+ years')) {
    return 'senior';
  }

  // Mid-level indicators
  if (skills.length >= 8 || text_lower.includes('5+ years') ||
      text_lower.includes('experienced') || text_lower.includes('senior')) {
    return 'mid';
  }

  return 'junior';
};

/**
 * Detect industry based on skills and content
 * @param {Array} skills - Detected skills
 * @returns {string} Industry key
 */
const detectIndustry = (skills) => {
  const techSkills = ['JavaScript', 'React', 'Node.js', 'Python', 'Java', 'AWS', 'Docker'];
  const hasTechSkills = skills.some(s => techSkills.includes(s));

  if (hasTechSkills) return 'tech';
  return 'general';
};

/**
 * Format date
 * @returns {string} Formatted date
 */
const formatDate = () => {
  const date = new Date();
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

/**
 * Generate a random selection from array
 * @param {Array} arr - Array to select from
 * @returns {any} Random item
 */
const randomChoice = (arr) => arr[Math.floor(Math.random() * arr.length)];

/**
 * Generate cover letter from resume data
 * @param {Object} params - Generation parameters
 * @param {Object} params.resumeData - Parsed resume data
 * @param {string} params.position - Job position
 * @param {string} params.company - Company name
 * @param {string} params.userName - User's full name
 * @param {string} params.userEmail - User's email
 * @returns {Object} Generated cover letter
 */
export const generateCoverLetter = ({
  resumeData,
  position = 'Software Engineer',
  company = 'the Company',
  userName = 'Applicant',
  userEmail = ''
}) => {
  try {
    console.log('Generating cover letter for:', { position, company, userName });

    // Get skills from resume
    const skills = resumeData?.skills || [];
    const topSkills = skills.slice(0, 4).join(', ') || 'relevant technologies';
    const skillCount = skills.length;

    // Detect level and industry
    const level = detectSkillLevel(JSON.stringify(resumeData), skills);
    const industry = detectIndustry(skills);
    const templates = INDUSTRY_TEMPLATES[industry] || INDUSTRY_TEMPLATES.general;

    // Generate content
    const role = level === 'senior' ? 'Senior Developer' :
                 level === 'mid' ? 'Developer' : 'Junior Developer';

    const achievement = randomChoice(ACHIEVEMENTS[level]);
    const impact = randomChoice(IMPACTS);
    const companyReason = randomChoice(COMPANY_REASONS);

    // Build paragraphs
    const opening = randomChoice(templates.opening)
      .replace(/{position}/g, position)
      .replace(/{company}/g, company)
      .replace(/{skills}/g, topSkills)
      .replace(/{role}/g, role);

    const body = randomChoice(templates.body)
      .replace(/{skills}/g, topSkills)
      .replace(/{achievement}/g, achievement)
      .replace(/{impact}/g, impact)
      .replace(/{company}/g, company)
      .replace(/{companyReason}/g, companyReason)
      .replace(/{position}/g, position);

    const closing = randomChoice(templates.closing)
      .replace(/{skills}/g, topSkills)
      .replace(/{company}/g, company);

    // Build full letter
    const date = formatDate();

    const fullLetter = `${date}

Hiring Manager
${company}

Dear Hiring Manager,

${opening}

${body}

${closing}

Sincerely,
${userName}
${userEmail}`;

    return {
      content: fullLetter,
      metadata: {
        position,
        company,
        generatedAt: new Date().toISOString(),
        skillLevel: level,
        industry,
        skillsUsed: skills.slice(0, 5)
      }
    };
  } catch (error) {
    console.error('generateCoverLetter error:', error);
    throw new Error('Failed to generate cover letter: ' + error.message);
  }
};

/**
 * Generate multiple cover letter variations
 * @param {Object} params - Generation parameters
 * @param {number} count - Number of variations to generate
 * @returns {Array} Array of cover letters
 */
export const generateCoverLetterVariations = (params, count = 3) => {
  const variations = [];
  for (let i = 0; i < count; i++) {
    variations.push(generateCoverLetter(params));
  }
  return variations;
};

/**
 * Customize cover letter with specific job details
 * @param {string} baseLetter - Base cover letter content
 * @param {Object} customizations - Custom details to insert
 * @returns {string} Customized letter
 */
export const customizeCoverLetter = (baseLetter, customizations) => {
  let customized = baseLetter;

  if (customizations.specificAchievements) {
    customized += `\n\nNotable Achievements:\n${customizations.specificAchievements}`;
  }

  if (customizations.whyThisCompany) {
    customized = customized.replace(
      'I am particularly drawn to',
      `I am particularly drawn to ${customizations.whyThisCompany}. Additionally, I am drawn to`
    );
  }

  if (customizations.relevantProject) {
    const projectPara = `\n\nOne project that demonstrates my capabilities is ${customizations.relevantProject}. This experience has prepared me well for the challenges at your company.`;
    customized = customized.replace('Sincerely,', `${projectPara}\n\nSincerely,`);
  }

  return customized;
};

/**
 * Download cover letter as text file
 * @param {string} content - Cover letter content
 * @param {string} filename - Desired filename
 */
export const downloadCoverLetter = (content, filename = 'cover-letter.txt') => {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

export default {
  generateCoverLetter,
  generateCoverLetterVariations,
  customizeCoverLetter,
  downloadCoverLetter
};

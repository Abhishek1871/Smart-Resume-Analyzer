import React, { useState, useEffect, forwardRef, useImperativeHandle, useCallback, useRef } from 'react';
import { motion } from 'framer-motion';
import { LayoutTemplate, Edit3, Download, Eye, Save, Plus, Trash2, Printer, User, Briefcase, GraduationCap, Mail, MapPin, Phone, Camera, Sparkles, Wand2, Zap, Globe, CheckCircle2, X, Check } from 'lucide-react';
import { ADVANCED_TEMPLATES, DynamicTemplate } from './AdvancedTemplates';
import { spellChecker } from '../utils/spellChecker';

const TEMPLATES = [
  { id: 'better_ats_classic', name: 'BetterCV ATS Classic', desc: 'Clean single-column with perfect ATS parse flow' },
  { id: 'better_ats_modern', name: 'BetterCV ATS Modern', desc: 'Polished split layout, contemporary ATS-friendly styling' },
  { id: 'better_ats_compact', name: 'BetterCV ATS Compact', desc: 'High density single-page format for dense experience' },
  { id: 'better_ats_elegant', name: 'BetterCV ATS Elegant', desc: 'Sophisticated serif layout with warm accent dividers' },
  { id: 'template9', name: 'Creative Designer', desc: 'Visual layout for UI/UX and creative roles' },
  { id: 'template10', name: 'Tech Minimalist', desc: 'Code-friendly layout for developers' },
  { id: 'template11', name: 'Academic Scholar', desc: 'Traditional CV format for research & academia' },
  { id: 'template8', name: 'Fresher Resume', desc: 'Highlights Education & Skills for entry-level' },
  { id: 'template7', name: 'Professional Resume', desc: 'Classic single-page with dark blue headers' },
  { id: 'template4', name: 'Professional Grid', desc: 'Modern two-column grid (Ref 4)' },
  { id: 'template3', name: 'Classic Centered', desc: 'Formal centered layout (Ref 3)' },
  { id: 'template1', name: 'Timeline Split', desc: 'Dates on left, content on right (Ref 1)' },
  { id: 'template2', name: 'Sidebar Right', desc: 'Contact and skills on right sidebar (Ref 2)' },
  { id: 'template5', name: 'Modern Gradient', desc: 'Vibrant sidebar with cyan gradients' },
  { id: 'template6', name: 'Elegant Colored', desc: 'Soft pastel headings and warm backgrounds' },
  { id: 'hf_professional', name: 'HireFlow ATS Pro', desc: 'Clean single-column, 100% ATS-tested professional layout' },
  { id: 'hf_clean_modern', name: 'HireFlow Clean Modern', desc: 'Minimalist design perfect for tech & creative roles' },
  { id: 'hf_senior_pro', name: 'HireFlow Senior Pro', desc: 'Executive-level template for experienced professionals' },
  { id: 'hf_career_change', name: 'HireFlow Career Change', desc: 'Highlights transferable skills for career pivots' },
  { id: 'hf_ats_senior', name: 'HireFlow ATS Senior', desc: 'Advanced ATS template for senior positions' },
  { id: 'hf_senior_modern', name: 'HireFlow Senior Modern', desc: 'Contemporary design for experienced professionals' },
  { id: 'standard', name: 'Standard Minimalist', desc: 'Clean, traditional, highest ATS pass rate' },
  { id: 'executive', name: 'Executive Pro', desc: 'Sophisticated typography, great for senior roles' },
  { id: 'modern', name: 'Modern Clean', desc: 'Sans-serif, airy spacing, contemporary feel' },
  { id: 'bold', name: 'Bold Headers', desc: 'Strong visual hierarchy, easy to scan' },
  ...ADVANCED_TEMPLATES
];

const TemplateThumbnail = ({ tpl }) => {
  const isAdv = tpl.id.startsWith('adv_');
  const config = tpl.config || {
    layout: { type: 'classic-block' },
    colors: { primary: '#1e293b', accent: '#3b82f6', bg: '#ffffff' }
  };
  const { primary, accent } = config.colors;
  const layout = config.layout.type;

  return (
    <div className="w-full h-full relative p-2 flex flex-col gap-1">
      {/* Mini Layout Representation */}
      {layout === 'classic-block' && (
        <>
          <div className="h-3 w-full rounded-[1px]" style={{ background: primary }}></div>
          <div className="flex gap-1 flex-1">
            <div className="flex-1 space-y-1">
              <div className="h-1 w-3/4 bg-slate-700/20"></div>
              <div className="h-1 w-full bg-slate-700/10"></div>
              <div className="h-1 w-full bg-slate-700/10"></div>
            </div>
          </div>
        </>
      )}
      {layout === 'modern-minimal' && (
        <div className="flex flex-col items-center gap-1 py-1">
          <div className="h-2 w-1/2 rounded-[1px]" style={{ background: primary }}></div>
          <div className="h-1 w-1/3 bg-slate-700/20 mb-1"></div>
          <div className="w-full space-y-1">
            <div className="h-1 w-full bg-slate-700/10"></div>
            <div className="h-1 w-full bg-slate-700/10"></div>
          </div>
        </div>
      )}
      {layout === 'creative-split' && (
        <div className="flex h-full gap-1">
          <div className="w-1/3 h-full rounded-[1px]" style={{ background: primary }}></div>
          <div className="flex-1 space-y-1 pt-1">
            <div className="h-1.5 w-3/4" style={{ background: accent }}></div>
            <div className="h-1 w-full bg-slate-700/10"></div>
            <div className="h-1 w-full bg-slate-700/10"></div>
          </div>
        </div>
      )}
      {layout === 'grid-box' && (
        <div className="grid grid-cols-2 gap-1 h-full">
          <div className="bg-slate-700/10 rounded-[1px]"></div>
          <div className="bg-slate-700/10 rounded-[1px]"></div>
          <div className="col-span-2 bg-slate-700/5 rounded-[1px] flex-1" style={{ borderTop: `2px solid ${primary}` }}></div>
        </div>
      )}

      {/* BetterCV ATS templates mini preview */}
      {tpl.id === 'better_ats_classic' && (
        <div className="flex flex-col h-full gap-1 p-0.5 select-none pointer-events-none">
          <div className="h-1.5 w-1/2 bg-blue-900 mx-auto rounded-[1px]"></div>
          <div className="h-0.5 w-3/4 bg-slate-400 mx-auto"></div>
          <div className="h-0.5 w-full bg-slate-300"></div>
          <div className="border-t border-slate-300 my-0.5"></div>
          <div className="space-y-0.5">
            <div className="h-1 w-1/3 bg-blue-900"></div>
            <div className="h-0.5 w-full bg-slate-300"></div>
            <div className="h-0.5 w-5/6 bg-slate-300"></div>
          </div>
        </div>
      )}
      {tpl.id === 'better_ats_modern' && (
        <div className="flex h-full gap-1 p-0.5 select-none pointer-events-none">
          <div className="w-[30%] h-full bg-teal-900 rounded-[1px] flex flex-col gap-0.5 p-0.5">
            <div className="h-1 w-full bg-white/40"></div>
            <div className="h-1 w-full bg-white/20"></div>
          </div>
          <div className="flex-1 space-y-0.5">
            <div className="h-1 w-3/4 bg-slate-800"></div>
            <div className="h-0.5 w-full bg-slate-300"></div>
            <div className="h-0.5 w-full bg-slate-300"></div>
          </div>
        </div>
      )}
      {tpl.id === 'better_ats_compact' && (
        <div className="flex flex-col h-full gap-0.5 p-0.5 select-none pointer-events-none">
          <div className="h-1 w-2/3 bg-slate-800 rounded-[1px]"></div>
          <div className="grid grid-cols-2 gap-0.5">
            <div className="h-0.5 bg-slate-300"></div>
            <div className="h-0.5 bg-slate-300"></div>
          </div>
          <div className="space-y-0.5 border-t border-slate-200 pt-0.5">
            <div className="h-1 w-1/2 bg-slate-700"></div>
            <div className="h-0.5 w-full bg-slate-300"></div>
            <div className="h-0.5 w-full bg-slate-300"></div>
          </div>
        </div>
      )}
      {tpl.id === 'better_ats_elegant' && (
        <div className="flex flex-col h-full gap-1 p-0.5 items-center select-none pointer-events-none">
          <div className="h-1.5 w-1/3 bg-red-950 rounded-[1px]"></div>
          <div className="h-0.5 w-1/2 bg-slate-400"></div>
          <div className="h-0.5 w-full bg-slate-300"></div>
          <div className="border-t border-red-950/20 w-full my-0.5"></div>
          <div className="w-full space-y-0.5">
            <div className="h-1 w-1/4 bg-red-950"></div>
            <div className="h-0.5 w-full bg-slate-300"></div>
          </div>
        </div>
      )}

      {/* HireFlow ATS Pro thumbnail */}
      {tpl.id === 'hf_professional' && (
        <div className="flex flex-col h-full gap-0.5 p-0.5 select-none pointer-events-none">
          <div className="h-1.5 w-1/2 bg-slate-800 mx-auto rounded-[1px]" />
          <div className="h-0.5 w-3/4 bg-slate-400 mx-auto" />
          <div className="border-t-2 border-slate-800 w-full my-0.5" />
          <div className="h-1 w-1/4 bg-slate-800" /><div className="h-0.5 w-full bg-slate-300" /><div className="h-0.5 w-5/6 bg-slate-300" />
          <div className="h-1 w-1/4 bg-slate-800 mt-0.5" /><div className="h-0.5 w-full bg-slate-300" />
        </div>
      )}
      {/* HireFlow Clean Modern thumbnail */}
      {tpl.id === 'hf_clean_modern' && (
        <div className="flex h-full gap-0.5 p-0.5 select-none pointer-events-none">
          <div className="w-[2px] h-full bg-indigo-600 rounded-full" />
          <div className="flex-1 flex flex-col gap-0.5 pl-0.5">
            <div className="h-1.5 w-2/3 bg-indigo-800 rounded-[1px]" />
            <div className="h-0.5 w-1/2 bg-slate-400" />
            <div className="border-t border-indigo-200 my-0.5" />
            <div className="h-1 w-1/3 bg-indigo-600" /><div className="h-0.5 w-full bg-slate-300" /><div className="h-0.5 w-4/5 bg-slate-300" />
          </div>
        </div>
      )}
      {/* HireFlow Senior Pro thumbnail */}
      {tpl.id === 'hf_senior_pro' && (
        <div className="flex flex-col h-full gap-0.5 p-0.5 select-none pointer-events-none">
          <div className="h-3 w-full bg-slate-900 rounded-[1px] flex items-center px-1 gap-0.5">
            <div className="h-1 w-1/3 bg-white/70 rounded-[1px]" />
            <div className="flex-1" />
            <div className="h-0.5 w-1/4 bg-white/40" />
          </div>
          <div className="h-1 w-1/4 bg-amber-600 mt-0.5" /><div className="h-0.5 w-full bg-slate-300" /><div className="h-0.5 w-5/6 bg-slate-300" />
          <div className="h-1 w-1/4 bg-amber-600 mt-0.5" /><div className="h-0.5 w-full bg-slate-300" />
        </div>
      )}
      {/* HireFlow Career Change thumbnail */}
      {tpl.id === 'hf_career_change' && (
        <div className="flex h-full gap-0.5 p-0.5 select-none pointer-events-none">
          <div className="w-[30%] h-full bg-emerald-700 rounded-[1px] flex flex-col gap-0.5 p-0.5">
            <div className="h-1 w-full bg-white/50" /><div className="h-0.5 w-full bg-white/30" /><div className="h-0.5 w-full bg-white/30" />
            <div className="h-0.5 w-full bg-white/20 mt-1" /><div className="h-0.5 w-full bg-white/20" />
          </div>
          <div className="flex-1 flex flex-col gap-0.5">
            <div className="h-1 w-3/4 bg-slate-700" /><div className="h-0.5 w-full bg-slate-300" /><div className="h-0.5 w-full bg-slate-300" />
          </div>
        </div>
      )}
      {/* HireFlow ATS Senior thumbnail */}
      {tpl.id === 'hf_ats_senior' && (
        <div className="flex flex-col h-full gap-0.5 p-0.5 select-none pointer-events-none">
          <div className="flex gap-0.5 items-center mb-0.5">
            <div className="h-1.5 w-1/2 bg-gray-900 rounded-[1px]" />
            <div className="flex-1 h-px bg-gray-300" />
          </div>
          <div className="h-0.5 w-2/3 bg-gray-500" />
          <div className="border-b border-gray-400 my-0.5" />
          <div className="h-1 w-1/3 bg-gray-900" /><div className="h-0.5 w-full bg-slate-300" /><div className="h-0.5 w-5/6 bg-slate-300" />
          <div className="h-1 w-1/3 bg-gray-900 mt-0.5" /><div className="h-0.5 w-full bg-slate-300" />
        </div>
      )}
      {/* HireFlow Senior Modern thumbnail */}
      {tpl.id === 'hf_senior_modern' && (
        <div className="flex flex-col h-full gap-0.5 p-0.5 select-none pointer-events-none">
          <div className="flex h-3 gap-0.5">
            <div className="flex-1 bg-sky-900 rounded-[1px] flex flex-col justify-center px-0.5">
              <div className="h-0.5 w-2/3 bg-white/70" /><div className="h-0.5 w-1/2 bg-white/40 mt-0.5" />
            </div>
            <div className="w-[35%] bg-sky-700 rounded-[1px]" />
          </div>
          <div className="h-1 w-1/3 bg-sky-900 mt-0.5" /><div className="h-0.5 w-full bg-slate-300" /><div className="h-0.5 w-4/5 bg-slate-300" />
        </div>
      )}

      {/* Standard templates fallback */}
      {!isAdv && !tpl.id.startsWith('better_ats_') && !tpl.id.startsWith('hf_') && (
        <div className="absolute inset-0 flex items-center justify-center opacity-20">
          <LayoutTemplate className="w-8 h-8 text-black" />
        </div>
      )}
    </div>
  );
};

const ResumeBuilder = forwardRef(({ parsedResume, extractedText, isFullScreen = false, onStatusChange }, ref) => {
  const [activeTab, setActiveTab] = useState('templates');
  const [selectedTemplate, setSelectedTemplate] = useState('template4');
  const [isGeneratingAI, setIsGeneratingAI] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [saveStatus, setSaveStatus] = useState('idle'); // idle, saving, saved, shared
  const [newSkill, setNewSkill] = useState('');

  useEffect(() => {
    if (onStatusChange) onStatusChange(saveStatus);
  }, [saveStatus, onStatusChange]);

  useImperativeHandle(ref, () => ({
    save: handleSave,
    share: handleShare,
    openAI: () => setActiveTab('ai')
  }));

  const aiGenerate = (type, role) => {
    setIsGeneratingAI(true);

    // Simulated AI content library
    const library = {
      'Software Engineer': {
        summary: 'Passionate Software Engineer with 5+ years of experience in building scalable web applications. Expert in React, Node.js, and Cloud Architecture. Proven track record of improving system performance by 40% and leading cross-functional development teams.',
        experience: '• Developed and maintained high-performance microservices using Node.js and AWS.\n• Collaborated with designers to implement responsive UI components using React and Tailwind CSS.\n• Reduced database query latency by 30% through advanced indexing and caching strategies.'
      },
      'Digital Marketing': {
        summary: 'Data-driven Digital Marketing specialist with a focus on SEO and ROI optimization. Expert in Google Ads, Meta Analytics, and Content Strategy. Successfully managed $500k+ budgets with an average 4.5x return on ad spend.',
        experience: '• Orchestrated comprehensive SEO audits resulting in a 65% increase in organic traffic.\n• Managed multi-channel PPC campaigns with a focus on lead generation and conversion optimization.\n• Led a team of 5 content creators to produce viral social media campaigns.'
      },
      'Sales Executive': {
        summary: 'Results-oriented Sales Professional with a history of exceeding targets by over 120%. Expert in relationship management, complex negotiations, and CRM optimization. Dedicated to driving revenue growth through strategic market analysis.',
        experience: '• Consistently outperformed annual sales quotas by 15-25% for four consecutive years.\n• Negotiated and closed enterprise-level contracts worth $1M+.\n• Optimized Salesforce workflows to improve team follow-up efficiency by 50%.'
      }
    };

    const content = library[role] || library['Software Engineer'];

    setTimeout(() => {
      if (type === 'summary') {
        updateField('summary', content.summary);
      } else if (type === 'experience') {
        const newExp = {
          title: role,
          company: 'Industry Leader',
          dates: '2020 - 2024',
          description: content.experience
        };
        setResumeData(prev => ({ ...prev, experience: [newExp, ...prev.experience] }));
      }
      setIsGeneratingAI(false);
      setActiveTab('edit'); // Jump to edit to show the result
    }, 1500);
  };

  const handleShare = () => {
    const url = window.location.href;
    navigator.clipboard.writeText(url).then(() => {
      // Temporary state change for feedback
      setSaveStatus('shared');
      setTimeout(() => setSaveStatus('idle'), 2000);
    });
  };

  const handleSave = () => {
    setSaveStatus('saving');
    // Simulate API call
    setTimeout(() => {
      localStorage.setItem('saved_resume', JSON.stringify(resumeData));
      setSaveStatus('saved');
      setTimeout(() => setSaveStatus('idle'), 2000);
    }, 1000);
  };

  const filteredTemplates = TEMPLATES.filter(t =>
    t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t.desc.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const [isEditingInline, setIsEditingInline] = useState(true);

  const [resumeData, setResumeData] = useState({
    name: 'Emily Williams',
    title: 'Digital Marketing Project Manager',
    email: 'example@bettercv.com',
    phone: '+1 202-555-0196',
    address: 'Washington, DC',
    linkedin: 'linkedin.com/in/username',
    github: 'github.com/username',
    photo: null,
    summary: 'Results-driven Digital Marketing Project Manager with over 9 years of experience leading end-to-end marketing and PR campaigns, optimizing budgets, and managing cross-functional teams of up to 70 people. Proven ability to drive project efficiency by reducing costs while maintaining high-quality outcomes.',
    experience: [
      { title: 'Project Manager', company: 'Prospect Solutions, Oklahoma City, OK', dates: 'Jan 2015 - Current', description: '• Generated, produced and maintained 42 end-to-end marketing and PR projects of which three became viral stunts. Completed all the projects within an approved budget, timescale, and expected quality.\n• Managed, led and coordinated various teams of up to 70 people to perform marketing programs. This included collaboration both with internal and external teams.' }
    ],
    education: [
      { degree: 'Business Administration, Bachelor of Science', institution: 'Yale University, Washington, D.C.', year: '2013' }
    ],
    skills: ['Scrum', 'SEO', 'SEA', 'Social Media']
  });

  const [typos, setTypos] = useState([]);

  const [scores, setScores] = useState({ spelling: 100, grammar: 100, readability: 100 });

  const analyzeSpelling = async (data) => {
    const textToScan = [
      data.name, data.title, data.summary,
      ...data.experience.flatMap(e => [e.title, e.company, e.description]),
      ...data.education.flatMap(e => [e.degree, e.institution])
    ].join(' ');

    const results = await spellChecker.check(textToScan);
    const newScores = spellChecker.calculateScores(results, textToScan.length);

    setTypos(results.map(r => ({
      word: textToScan.substring(r.offset, r.offset + r.length),
      suggestion: r.replacements[0]?.value || 'Check spelling',
      type: r.rule.issueType
    })));
    setScores(newScores);
  };

  useEffect(() => {
    analyzeSpelling(resumeData);
  }, [resumeData]);

  useEffect(() => {
    if (parsedResume) {
      setResumeData(prev => ({
        ...prev,
        name: parsedResume.contactInfo?.name || parsedResume.name || prev.name,
        title: parsedResume.title || prev.title,
        email: parsedResume.contactInfo?.email || parsedResume.email || prev.email,
        phone: parsedResume.contactInfo?.phone || parsedResume.phone || prev.phone,
        address: parsedResume.contactInfo?.address || parsedResume.address || prev.address,
        summary: parsedResume.summary || prev.summary,
        experience: Array.isArray(parsedResume.experience) && parsedResume.experience.length > 0 ? parsedResume.experience : prev.experience,
        education: Array.isArray(parsedResume.education) && parsedResume.education.length > 0 ? parsedResume.education : prev.education,
        skills: Array.isArray(parsedResume.skills) && parsedResume.skills.length > 0 ? parsedResume.skills : prev.skills
      }));
    }
  }, [parsedResume]);

  const updateField = (field, value) => {
    setResumeData(prev => ({ ...prev, [field]: value }));
  };

  const updateArrayField = (section, index, field, value) => {
    setResumeData(prev => ({
      ...prev,
      [section]: prev[section].map((item, i) =>
        i === index ? { ...item, [field]: value } : item
      )
    }));
  };

  const addItem = (section) => {
    const newItem = section === 'experience'
      ? { title: 'New Role', company: 'Company Name', dates: '2023 - Present', description: 'Describe your responsibilities...' }
      : { degree: 'Degree Name', institution: 'University Name', year: '2023' };
    setResumeData(prev => ({ ...prev, [section]: [...prev[section], newItem] }));
  };

  const removeItem = (section, index) => {
    setResumeData(prev => ({
      ...prev,
      [section]: prev[section].filter((_, i) => i !== index)
    }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => updateField('photo', reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handlePrint = () => window.print();

  const SuggestionPopup = ({ match, onApply, onIgnore, onDismiss }) => {
    if (!match) return null;

    return (
      <div className="fixed z-[9999] bg-white rounded-2xl shadow-2xl border border-slate-200 p-4 w-64 animate-in fade-in zoom-in duration-200"
        style={{ top: match.y + 20, left: match.x }}>
        <div className="flex justify-between items-start mb-3">
          <span className="text-[10px] font-black uppercase tracking-widest text-red-500 bg-red-50 px-2 py-0.5 rounded-full">
            {match.rule.issueType === 'misspelling' ? 'Spelling' : 'Grammar'}
          </span>
          <button onClick={onDismiss} className="text-slate-400 hover:text-slate-600 transition-colors">
            <X className="w-3 h-3" />
          </button>
        </div>

        <p className="text-sm font-medium text-slate-800 mb-4">{match.message}</p>

        <div className="space-y-2">
          {match.replacements.slice(0, 3).map((rep, i) => (
            <button
              key={i}
              onClick={() => onApply(rep.value)}
              className="w-full text-left px-3 py-2 rounded-xl bg-slate-50 hover:bg-cyan-500 hover:text-white text-sm font-bold transition-all flex justify-between items-center group"
            >
              {rep.value}
              <Check className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
          ))}
        </div>

        <div className="mt-4 pt-3 border-t border-slate-100 flex gap-2">
          <button
            onClick={onIgnore}
            className="flex-1 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-slate-600 transition-colors py-1"
          >
            Ignore
          </button>
          <button
            onClick={() => {
              spellChecker.addToDictionary(match.word);
              onIgnore();
            }}
            className="flex-1 text-[10px] font-black uppercase tracking-widest text-cyan-500 hover:text-cyan-600 transition-colors py-1"
          >
            Add to Dict
          </button>
        </div>
      </div>
    );
  };

  const renderEditable = (field, value, className = "") => {
    const [isFocused, setIsFocused] = useState(false);
    const [fieldMatches, setFieldMatches] = useState([]);
    const [activeMatch, setActiveMatch] = useState(null);
    const checkTimeout = useRef(null);
    const isMultiline = field === 'summary' || field.includes('description');

    const performCheck = useCallback(async (text) => {
      const results = await spellChecker.check(text);
      setFieldMatches(results);
    }, []);

    useEffect(() => {
      if (value && !isFocused) {
        performCheck(value);
      }
    }, [value, performCheck, isFocused]);

    const handleInput = (e) => {
      const text = e.target.innerText;
      if (checkTimeout.current) clearTimeout(checkTimeout.current);
      checkTimeout.current = setTimeout(() => {
        performCheck(text);
      }, 1000);
    };

    const renderWithHighlights = () => {
      if (!value || fieldMatches.length === 0) return value;

      let result = [];
      let lastOffset = 0;
      const sortedMatches = [...fieldMatches].sort((a, b) => a.offset - b.offset);

      sortedMatches.forEach((match, i) => {
        result.push(value.substring(lastOffset, match.offset));
        const word = value.substring(match.offset, match.offset + match.length);
        result.push(
          <span
            key={i}
            className="spell-error cursor-help relative group"
            onClick={(e) => {
              e.stopPropagation();
              const rect = e.target.getBoundingClientRect();
              setActiveMatch({
                ...match,
                word,
                x: rect.left,
                y: rect.top + window.scrollY
              });
            }}
          >
            {word}
            <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-slate-900 text-white text-[10px] rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50">
              {match.message}
            </span>
          </span>
        );
        lastOffset = match.offset + match.length;
      });

      result.push(value.substring(lastOffset));
      return result;
    };

    const applyCorrection = (replacement) => {
      if (!activeMatch) return;
      const newValue = value.substring(0, activeMatch.offset) + replacement + value.substring(activeMatch.offset + activeMatch.length);

      if (field.includes('.')) {
        const [section, idx, key] = field.split('.');
        updateArrayField(section, parseInt(idx), key, newValue);
      } else {
        updateField(field, newValue);
      }
      setActiveMatch(null);
    };

    return (
      <div className="relative inline-block w-full">
        <span
          contentEditable={isEditingInline}
          suppressContentEditableWarning={true}
          onFocus={() => setIsFocused(true)}
          onInput={handleInput}
          onBlur={(e) => {
            setIsFocused(false);
            const newValue = e.target.innerText;
            if (field.includes('.')) {
              const [section, idx, key] = field.split('.');
              updateArrayField(section, parseInt(idx), key, newValue);
            } else {
              updateField(field, newValue);
            }
          }}
          className={`outline-none transition-all ${isEditingInline ? 'hover:bg-black/5 rounded cursor-text px-1' : ''} ${isMultiline ? 'whitespace-pre-wrap block w-full' : 'inline-block'} ${className}`}
        >
          {isFocused ? value : renderWithHighlights()}
        </span>

        {activeMatch && (
          <SuggestionPopup
            match={activeMatch}
            onApply={applyCorrection}
            onIgnore={() => setActiveMatch(null)}
            onDismiss={() => setActiveMatch(null)}
          />
        )}
      </div>
    );
  };

  // Template Renderers (Nested for scope access)
  const Template4 = ({ data }) => (
    <div style={{ width: '210mm', minHeight: '297mm', WebkitPrintColorAdjust: 'exact' }} className="shadow-2xl bg-white text-gray-900 font-sans resume-document p-12 mx-auto">
      <div className="flex justify-between items-end mb-10 border-b-4 border-gray-900 pb-6">
        <div>
          <h1 className="text-5xl font-black text-gray-900 tracking-tight uppercase leading-none mb-2">{renderEditable('name', data.name)}</h1>
          <p className="text-xl text-gray-600 font-medium italic">{renderEditable('title', data.title)}</p>
        </div>
        <div className="text-right text-sm text-gray-700 space-y-1 font-medium">
          <p>{renderEditable('address', data.address)}</p>
          <p>{renderEditable('phone', data.phone)}</p>
          <p>{renderEditable('email', data.email)}</p>
        </div>
      </div>
      <div className="mb-10">
        <h2 className="text-sm font-bold uppercase tracking-widest bg-gray-900 text-white px-3 py-1 inline-block mb-4">Summary</h2>
        <p className="text-sm leading-relaxed text-gray-800 leading-6">{renderEditable('summary', data.summary)}</p>
      </div>
      <div className="mb-10">
        <h2 className="text-sm font-bold uppercase tracking-widest bg-gray-900 text-white px-3 py-1 inline-block mb-4">Experience</h2>
        <div className="space-y-8">
          {(data.experience || []).map((exp, i) => (
            <div key={i} className="flex gap-8 group relative">
              {isEditingInline && (
                <button onClick={() => removeItem('experience', i)} className="absolute -left-8 top-1 opacity-0 group-hover:opacity-100 text-red-500 hover:text-red-700 transition-opacity">
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
              <div className="w-36 flex-shrink-0 text-sm font-bold text-gray-500 pt-1 border-r border-gray-200">{renderEditable(`experience.${i}.dates`, exp.dates)}</div>
              <div className="flex-1">
                <h3 className="font-bold text-lg text-gray-900">{renderEditable(`experience.${i}.title`, exp.title)}</h3>
                <p className="text-sm font-bold text-cyan-700 mb-3 uppercase tracking-tighter">{renderEditable(`experience.${i}.company`, exp.company)}</p>
                <div className="text-sm leading-relaxed text-gray-700 whitespace-pre-wrap">{renderEditable(`experience.${i}.description`, exp.description)}</div>
              </div>
            </div>
          ))}
          {isEditingInline && (
            <button onClick={() => addItem('experience')} className="flex items-center gap-2 text-cyan-600 font-bold text-xs uppercase tracking-widest hover:text-cyan-700 transition-colors pt-4">
              <Plus className="w-4 h-4" /> Add Experience
            </button>
          )}
        </div>
      </div>
    </div>
  );

  const Template3 = ({ data }) => (
    <div style={{ width: '210mm', minHeight: '297mm', WebkitPrintColorAdjust: 'exact' }} className="shadow-2xl bg-white text-gray-900 font-serif resume-document p-12 mx-auto">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold mb-3 tracking-tight">{renderEditable('name', data.name)}</h1>
        <div className="flex justify-center items-center gap-4 text-sm text-gray-600 font-medium">
          <span>{renderEditable('address', data.address)}</span>
          <span>•</span>
          <span>{renderEditable('phone', data.phone)}</span>
          <span>•</span>
          <span>{renderEditable('email', data.email)}</span>
        </div>
      </div>
      <div className="mb-8">
        <h2 className="text-center font-bold uppercase tracking-widest mb-4 relative flex items-center justify-center">
          <span className="bg-white px-4 relative z-10 text-gray-900">Summary</span>
          <div className="absolute w-full h-px bg-gray-300 top-1/2"></div>
        </h2>
        <p className="text-sm leading-relaxed text-center italic text-gray-700 px-6">{renderEditable('summary', data.summary)}</p>
      </div>
      <div className="mb-8">
        <h2 className="text-center font-bold uppercase tracking-widest mb-4 relative flex items-center justify-center">
          <span className="bg-white px-4 relative z-10 text-gray-900">Experience</span>
          <div className="absolute w-full h-px bg-gray-300 top-1/2"></div>
        </h2>
        <div className="space-y-6">
          {(data.experience || []).map((exp, i) => (
            <div key={i} className="group relative">
              {isEditingInline && (
                <button onClick={() => removeItem('experience', i)} className="absolute -left-8 top-1 opacity-0 group-hover:opacity-100 text-red-500 hover:text-red-700 transition-opacity">
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
              <div className="flex justify-between items-center mb-1">
                <h3 className="font-bold text-base">{renderEditable(`experience.${i}.title`, exp.title)}</h3>
                <div className="text-sm italic">{renderEditable(`experience.${i}.dates`, exp.dates)}</div>
              </div>
              <p className="text-sm font-bold text-gray-600 mb-2">{renderEditable(`experience.${i}.company`, exp.company)}</p>
              <p className="text-sm leading-relaxed whitespace-pre-wrap pl-4 border-l-2 border-gray-100">{renderEditable(`experience.${i}.description`, exp.description)}</p>
            </div>
          ))}
          {isEditingInline && (
            <button onClick={() => addItem('experience')} className="w-full flex justify-center items-center gap-2 text-gray-400 hover:text-gray-600 transition-colors pt-4 italic text-sm">
              <Plus className="w-4 h-4" /> Add Experience Entry
            </button>
          )}
        </div>
      </div>
    </div>
  );

  const Template2 = ({ data }) => (
    <div style={{ width: '210mm', minHeight: '297mm', display: 'flex', flexDirection: 'row', WebkitPrintColorAdjust: 'exact', printColorAdjust: 'exact', overflow: 'hidden' }} className="shadow-2xl bg-[#F8F9FA] text-gray-900 font-sans resume-document mx-auto">
      <div style={{ width: '67%', flexShrink: 0, boxSizing: 'border-box', padding: '3.5rem 2rem 3.5rem 3.5rem' }}>
        <div className="mb-8">
          <h1 className="text-4xl font-black text-gray-900 tracking-tight">{renderEditable('name', data.name)}</h1>
          <p className="text-xl text-cyan-600 font-bold">{renderEditable('title', data.title)}</p>
        </div>
        <div className="mb-8">
          <h2 className="text-lg font-bold border-b-2 border-cyan-500 pb-1 mb-4 flex items-center gap-2"><Briefcase className="w-5 h-5 text-cyan-500" /> Experience</h2>
          <div className="space-y-6">
            {(data.experience || []).map((exp, i) => (
              <div key={i} className="group relative">
                {isEditingInline && (
                  <button onClick={() => removeItem('experience', i)} className="absolute -left-6 top-1 opacity-0 group-hover:opacity-100 text-red-500 transition-opacity"><Trash2 className="w-3 h-3" /></button>
                )}
                <h3 className="font-bold text-base text-gray-900">{renderEditable(`experience.${i}.title`, exp.title)}</h3>
                <p className="text-sm text-cyan-600 font-bold mb-2">{renderEditable(`experience.${i}.company`, exp.company)} | {renderEditable(`experience.${i}.dates`, exp.dates)}</p>
                <p className="text-sm leading-relaxed whitespace-pre-wrap text-gray-700">{renderEditable(`experience.${i}.description`, exp.description)}</p>
              </div>
            ))}
            {isEditingInline && (
              <button onClick={() => addItem('experience')} className="text-xs font-bold text-cyan-600 uppercase flex items-center gap-1 hover:underline"><Plus className="w-3 h-3" /> Add Role</button>
            )}
          </div>
        </div>
      </div>
      <div style={{ width: '33%', flexShrink: 0, boxSizing: 'border-box', padding: '3.5rem 2rem', backgroundColor: '#0f172a', WebkitPrintColorAdjust: 'exact', printColorAdjust: 'exact' }} className="text-white">
        <div className="mb-10 text-sm space-y-4">
          <div className="flex items-center gap-3"><Mail className="w-4 h-4 text-cyan-400" /> {renderEditable('email', data.email)}</div>
          <div className="flex items-center gap-3"><Phone className="w-4 h-4 text-cyan-400" /> {renderEditable('phone', data.phone)}</div>
          <div className="flex items-center gap-3"><MapPin className="w-4 h-4 text-cyan-400" /> {renderEditable('address', data.address)}</div>
        </div>
        <div>
          <h2 className="text-sm font-black uppercase tracking-widest text-cyan-400 border-b border-white/10 pb-2 mb-4">Skills</h2>
          <div className="space-y-2">
            {(data.skills || []).map((skill, i) => (
              <div key={i} className="text-sm flex items-center gap-2"><div className="w-1.5 h-1.5 bg-cyan-400 rounded-full"></div>{skill}</div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const Template1 = ({ data }) => (
    <div style={{ width: '210mm', minHeight: '297mm', WebkitPrintColorAdjust: 'exact' }} className="shadow-2xl bg-white text-gray-900 font-sans resume-document p-12 mx-auto">
      <div className="border-l-8 border-gray-900 pl-6 mb-10">
        <h1 className="text-5xl font-black text-gray-900 uppercase tracking-tighter leading-none mb-2">
          {renderEditable('name', data.name)}
        </h1>
        <p className="text-xl text-gray-500 font-bold uppercase tracking-widest">
          {renderEditable('title', data.title)}
        </p>
      </div>

      <div className="grid grid-cols-12 gap-10">
        <div className="col-span-4 space-y-8">
          <section>
            <h2 className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 mb-4">Contact</h2>
            <div className="space-y-2 text-sm font-medium">
              <p>{renderEditable('email', data.email)}</p>
              <p>{renderEditable('phone', data.phone)}</p>
              <p>{renderEditable('address', data.address)}</p>
            </div>
          </section>
          <section>
            <h2 className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 mb-4">Skills</h2>
            <div className="flex flex-wrap gap-2">
              {(data.skills || []).map((skill, i) => (
                <span key={i} className="text-sm font-bold bg-gray-100 px-2 py-1 rounded">{skill}</span>
              ))}
            </div>
          </section>
        </div>
        <div className="col-span-8 space-y-10">
          <section>
            <h2 className="text-lg font-black uppercase tracking-tight border-b-2 border-gray-100 pb-2 mb-6">Experience</h2>
            <div className="space-y-8">
              {(data.experience || []).map((exp, i) => (
                <div key={i} className="relative group">
                  {isEditingInline && (
                    <button onClick={() => removeItem('experience', i)} className="absolute -left-6 top-1 opacity-0 group-hover:opacity-100 text-red-500 transition-opacity"><Trash2 className="w-4 h-4" /></button>
                  )}
                  <div className="flex justify-between items-baseline mb-1">
                    <h3 className="font-bold text-gray-900">{renderEditable(`experience.${i}.title`, exp.title)}</h3>
                    <span className="text-xs font-bold text-gray-400 uppercase">{renderEditable(`experience.${i}.dates`, exp.dates)}</span>
                  </div>
                  <p className="text-sm font-bold text-gray-500 mb-2">{renderEditable(`experience.${i}.company`, exp.company)}</p>
                  <p className="text-sm leading-relaxed text-gray-600">{renderEditable(`experience.${i}.description`, exp.description)}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );

  const Template5 = ({ data }) => (
    <div style={{ width: '210mm', minHeight: '297mm', display: 'flex', flexDirection: 'row', WebkitPrintColorAdjust: 'exact' }} className="shadow-2xl bg-white text-gray-900 font-sans resume-document flex mx-auto">
      <div className="w-1/3 bg-gradient-to-b from-slate-900 via-cyan-900 to-slate-900 text-white p-14">
        <div className="mb-10">
          <div className="w-32 h-32 rounded-3xl bg-white/10 border border-white/20 mb-6 overflow-hidden flex items-center justify-center mx-auto shadow-2xl">
            {data.photo ? <img src={data.photo} alt="Profile" className="w-full h-full object-cover" /> : <User className="w-12 h-12 text-white/50" />}
          </div>
          <h1 className="text-2xl font-black text-center leading-tight mb-2">{renderEditable('name', data.name)}</h1>
          <p className="text-cyan-400 text-xs font-black uppercase tracking-widest text-center">{renderEditable('title', data.title)}</p>
        </div>
        <div className="space-y-8">
          <section>
            <h2 className="text-[10px] font-black uppercase tracking-[0.3em] text-cyan-400 mb-4 border-b border-white/10 pb-2">Info</h2>
            <div className="space-y-4 text-[11px] font-medium text-gray-300">
              <div className="flex items-center gap-3"><Mail className="w-3 h-3 text-cyan-400" /> {renderEditable('email', data.email)}</div>
              <div className="flex items-center gap-3"><Phone className="w-3 h-3 text-cyan-400" /> {renderEditable('phone', data.phone)}</div>
              <div className="flex items-center gap-3"><MapPin className="w-3 h-3 text-cyan-400" /> {renderEditable('address', data.address)}</div>
            </div>
          </section>
          <section>
            <h2 className="text-[10px] font-black uppercase tracking-[0.3em] text-cyan-400 mb-4 border-b border-white/10 pb-2">Expertise</h2>
            <div className="flex flex-wrap gap-2">
              {(data.skills || []).map((skill, i) => (
                <span key={i} className="text-[10px] font-bold bg-white/5 border border-white/10 px-2 py-1 rounded-lg">{skill}</span>
              ))}
            </div>
          </section>
        </div>
      </div>
      <div className="flex-1 p-16">
        <section className="mb-12">
          <h2 className="text-xs font-black uppercase tracking-[0.3em] text-gray-400 mb-6 flex items-center gap-4">
            <span>Summary</span>
            <div className="flex-1 h-px bg-gray-100"></div>
          </h2>
          <p className="text-sm leading-relaxed text-gray-600 italic">"{renderEditable('summary', data.summary)}"</p>
        </section>
        <section>
          <h2 className="text-xs font-black uppercase tracking-[0.3em] text-gray-400 mb-8 flex items-center gap-4">
            <span>Experience</span>
            <div className="flex-1 h-px bg-gray-100"></div>
          </h2>
          <div className="space-y-10">
            {(data.experience || []).map((exp, i) => (
              <div key={i} className="relative group">
                {isEditingInline && (
                  <button onClick={() => removeItem('experience', i)} className="absolute -left-6 top-1 opacity-0 group-hover:opacity-100 text-red-500 transition-opacity"><Trash2 className="w-4 h-4" /></button>
                )}
                <div className="flex justify-between items-baseline mb-2">
                  <h3 className="font-black text-gray-900 uppercase tracking-tight text-base">{renderEditable(`experience.${i}.title`, exp.title)}</h3>
                  <span className="text-[10px] font-black text-cyan-600 uppercase">{renderEditable(`experience.${i}.dates`, exp.dates)}</span>
                </div>
                <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-3">{renderEditable(`experience.${i}.company`, exp.company)}</p>
                <div className="text-sm leading-relaxed text-gray-600 border-l-2 border-cyan-500/20 pl-4 ml-1">
                  {renderEditable(`experience.${i}.description`, exp.description)}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );

  const Template7 = ({ data }) => (
    <div style={{ width: '210mm', minHeight: '297mm', WebkitPrintColorAdjust: 'exact' }} className="shadow-2xl bg-white text-gray-900 font-sans resume-document p-12 mx-auto">
      <div className="bg-slate-800 -mt-12 -mx-12 p-12 mb-10 text-white shadow-lg">
        <h1 className="text-4xl font-black mb-2 uppercase tracking-tight">{renderEditable('name', data.name)}</h1>
        <p className="text-xl text-cyan-400 font-bold mb-4">{renderEditable('title', data.title)}</p>
        <div className="flex flex-wrap gap-4 text-sm text-gray-300">
          <span>{renderEditable('email', data.email)}</span> | <span>{renderEditable('phone', data.phone)}</span> | <span>{renderEditable('address', data.address)}</span>
        </div>
      </div>
      <div className="space-y-10">
        <section>
          <h2 className="text-lg font-black text-slate-800 uppercase tracking-widest border-b-4 border-slate-800 pb-2 mb-6">Professional Summary</h2>
          <p className="text-sm leading-relaxed text-gray-700">{renderEditable('summary', data.summary)}</p>
        </section>
        <section>
          <h2 className="text-lg font-black text-slate-800 uppercase tracking-widest border-b-4 border-slate-800 pb-2 mb-6">Work Experience</h2>
          <div className="space-y-8">
            {(data.experience || []).map((exp, i) => (
              <div key={i} className="group relative">
                {isEditingInline && (
                  <button onClick={() => removeItem('experience', i)} className="absolute -left-6 top-1 opacity-0 group-hover:opacity-100 text-red-500 transition-opacity"><Trash2 className="w-4 h-4" /></button>
                )}
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="font-bold text-lg text-slate-900">{renderEditable(`experience.${i}.title`, exp.title)}</h3>
                  <span className="text-sm font-black text-slate-500 uppercase">{renderEditable(`experience.${i}.dates`, exp.dates)}</span>
                </div>
                <p className="text-sm font-black text-cyan-700 mb-3 uppercase tracking-tighter">{renderEditable(`experience.${i}.company`, exp.company)}</p>
                <div className="text-sm leading-relaxed text-gray-700 border-l-2 border-slate-100 pl-4">
                  {renderEditable(`experience.${i}.description`, exp.description)}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );

  const Template8 = ({ data }) => (
    <div style={{ width: '210mm', minHeight: '297mm', WebkitPrintColorAdjust: 'exact' }} className="shadow-2xl bg-white text-gray-900 font-sans resume-document p-12 mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-black text-gray-900 mb-2">{renderEditable('name', data.name)}</h1>
        <div className="flex justify-center gap-4 text-sm font-bold text-gray-500 uppercase tracking-widest">
          <span>{renderEditable('email', data.email)}</span>
          <span>•</span>
          <span>{renderEditable('phone', data.phone)}</span>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-12">
        <div className="col-span-1 space-y-10">
          <section>
            <h2 className="text-sm font-black text-white bg-gray-900 px-3 py-1 mb-6 inline-block">Education</h2>
            <div className="space-y-6">
              {(data.education || []).map((edu, i) => (
                <div key={i}>
                  <p className="font-bold text-sm text-gray-900">{renderEditable(`education.${i}.institution`, edu.institution)}</p>
                  <p className="text-xs text-gray-500 italic">{renderEditable(`education.${i}.degree`, edu.degree)}</p>
                  <p className="text-xs font-bold text-gray-900 mt-1">{renderEditable(`education.${i}.year`, edu.year)}</p>
                </div>
              ))}
            </div>
          </section>
          <section>
            <h2 className="text-sm font-black text-white bg-gray-900 px-3 py-1 mb-6 inline-block">Skills</h2>
            <div className="flex flex-wrap gap-2">
              {(data.skills || []).map((s, i) => (
                <span key={i} className="text-xs font-bold border border-gray-200 px-2 py-1 rounded-full">{s}</span>
              ))}
            </div>
          </section>
        </div>
        <div className="col-span-2 space-y-10">
          <section>
            <h2 className="text-sm font-black uppercase tracking-[0.2em] border-b-2 border-gray-900 pb-2 mb-6">Objective</h2>
            <p className="text-sm text-gray-600 leading-relaxed italic">{renderEditable('summary', data.summary)}</p>
          </section>
          <section>
            <h2 className="text-sm font-black uppercase tracking-[0.2em] border-b-2 border-gray-900 pb-2 mb-6">Experience</h2>
            <div className="space-y-8">
              {(data.experience || []).map((exp, i) => (
                <div key={i}>
                  <h3 className="font-bold text-base text-gray-900">{renderEditable(`experience.${i}.title`, exp.title)}</h3>
                  <div className="flex justify-between text-xs font-bold text-gray-400 mb-2">
                    <span>{renderEditable(`experience.${i}.company`, exp.company)}</span>
                    <span>{renderEditable(`experience.${i}.dates`, exp.dates)}</span>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed">{renderEditable(`experience.${i}.description`, exp.description)}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );

  const Template10 = ({ data }) => (
    <div style={{ width: '210mm', minHeight: '297mm', WebkitPrintColorAdjust: 'exact' }} className="shadow-2xl bg-gray-50 text-slate-800 font-mono resume-document border-t-8 border-cyan-500 p-12 mx-auto">
      <div className="mb-10">
        <h1 className="text-3xl font-bold mb-1 text-slate-900 tracking-tighter">
          <span className="text-cyan-600">&lt;</span>{renderEditable('name', data.name)}<span className="text-cyan-600"> /&gt;</span>
        </h1>
        <p className="text-sm text-slate-500 font-bold mb-4">// {renderEditable('title', data.title)}</p>
        <div className="text-xs text-slate-400 flex gap-4">
          <span>const email = "{renderEditable('email', data.email)}"</span>
          <span>const loc = "{renderEditable('address', data.address)}"</span>
        </div>
      </div>
      <div className="space-y-8">
        <section>
          <h2 className="text-sm font-bold text-cyan-600 mb-4 uppercase tracking-widest underline decoration-2 underline-offset-4">.experience()</h2>
          <div className="space-y-6">
            {(data.experience || []).map((exp, i) => (
              <div key={i} className="border-l border-slate-200 pl-6">
                <div className="flex justify-between items-center mb-1">
                  <h3 className="font-bold text-sm text-slate-900 italic">"{renderEditable(`experience.${i}.title`, exp.title)}"</h3>
                  <span className="text-[10px] text-slate-400">[{renderEditable(`experience.${i}.dates`, exp.dates)}]</span>
                </div>
                <p className="text-[11px] text-slate-500 font-bold mb-2">@ {renderEditable(`experience.${i}.company`, exp.company)}</p>
                <p className="text-xs leading-relaxed text-slate-600 whitespace-pre-wrap">{renderEditable(`experience.${i}.description`, exp.description)}</p>
              </div>
            ))}
          </div>
        </section>
        <section>
          <h2 className="text-sm font-bold text-cyan-600 mb-4 uppercase tracking-widest underline decoration-2 underline-offset-4">.skills()</h2>
          <div className="text-xs text-slate-500 leading-relaxed">
            [ {(data.skills || []).map((s, i) => <span key={i}>"{s}"{i < (data.skills || []).length - 1 ? ', ' : ' '}</span>)} ]
          </div>
        </section>
      </div>
    </div>
  );

  const TemplateAtsClassic = ({ data }) => {
    return (
      <div style={{ width: '210mm', minHeight: '297mm', WebkitPrintColorAdjust: 'exact' }} className="shadow-2xl bg-white text-slate-900 font-sans resume-document p-16 mx-auto">
        <div className="text-center mb-8 border-b-2 border-slate-900 pb-6">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 mb-1">{renderEditable('name', data.name)}</h1>
          <p className="text-base font-bold text-blue-800 uppercase tracking-wider mb-3">{renderEditable('title', data.title)}</p>
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs text-slate-600 font-medium">
            {data.email && <span className="flex items-center gap-1"><Mail className="w-3.5 h-3.5 text-slate-400" /> {renderEditable('email', data.email)}</span>}
            {data.phone && <span className="flex items-center gap-1"><Phone className="w-3.5 h-3.5 text-slate-400" /> {renderEditable('phone', data.phone)}</span>}
            {data.address && <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-slate-400" /> {renderEditable('address', data.address)}</span>}
            {data.linkedin && <span className="flex items-center gap-1"><Globe className="w-3.5 h-3.5 text-slate-400" /> {renderEditable('linkedin', data.linkedin)}</span>}
            {data.github && <span className="flex items-center gap-1"><Globe className="w-3.5 h-3.5 text-slate-400" /> {renderEditable('github', data.github)}</span>}
          </div>
        </div>

        <div className="space-y-6">
          {data.summary && (
            <section>
              <h2 className="text-sm font-bold uppercase tracking-widest text-slate-900 border-b-2 border-blue-900 pb-1 mb-3">Professional Summary</h2>
              <p className="text-xs leading-relaxed text-slate-700">{renderEditable('summary', data.summary)}</p>
            </section>
          )}

          {data.experience && data.experience.length > 0 && (
            <section>
              <div className="flex justify-between items-baseline border-b-2 border-blue-900 pb-1 mb-3">
                <h2 className="text-sm font-bold uppercase tracking-widest text-slate-900">Professional Experience</h2>
                {isEditingInline && (
                  <button onClick={() => addItem('experience')} className="text-[10px] bg-blue-50 text-blue-900 px-2 py-0.5 rounded font-black uppercase tracking-wider no-print hover:bg-blue-100 transition-colors">
                    + Add Role
                  </button>
                )}
              </div>
              <div className="space-y-5">
                {data.experience.map((exp, i) => (
                  <div key={i} className="relative group" style={{ breakInside: 'avoid' }}>
                    {isEditingInline && (
                      <button onClick={() => removeItem('experience', i)} className="absolute -left-6 top-1 opacity-0 group-hover:opacity-100 text-red-500 transition-opacity"><Trash2 className="w-4 h-4" /></button>
                    )}
                    <div className="flex justify-between items-baseline mb-1">
                      <div>
                        <span className="font-extrabold text-sm text-slate-900">{renderEditable(`experience.${i}.title`, exp.title)}</span>
                        <span className="text-slate-400 mx-2">|</span>
                        <span className="font-bold text-xs text-blue-800">{renderEditable(`experience.${i}.company`, exp.company)}</span>
                      </div>
                      <span className="text-xs font-bold text-slate-500 whitespace-nowrap">{renderEditable(`experience.${i}.dates`, exp.dates)}</span>
                    </div>
                    <div className="text-xs leading-relaxed text-slate-700 whitespace-pre-wrap pl-3 border-l-2 border-slate-100">
                      {renderEditable(`experience.${i}.description`, exp.description)}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {data.education && data.education.length > 0 && (
            <section>
              <div className="flex justify-between items-baseline border-b-2 border-blue-900 pb-1 mb-3">
                <h2 className="text-sm font-bold uppercase tracking-widest text-slate-900">Education</h2>
                {isEditingInline && (
                  <button onClick={() => addItem('education')} className="text-[10px] bg-blue-50 text-blue-900 px-2 py-0.5 rounded font-black uppercase tracking-wider no-print hover:bg-blue-100 transition-colors">
                    + Add Education
                  </button>
                )}
              </div>
              <div className="space-y-4">
                {data.education.map((edu, i) => (
                  <div key={i} className="relative group" style={{ breakInside: 'avoid' }}>
                    {isEditingInline && (
                      <button onClick={() => removeItem('education', i)} className="absolute -left-6 top-1 opacity-0 group-hover:opacity-100 text-red-500 transition-opacity"><Trash2 className="w-4 h-4" /></button>
                    )}
                    <div className="flex justify-between items-baseline">
                      <div>
                        <span className="font-bold text-sm text-slate-900">{renderEditable(`education.${i}.degree`, edu.degree)}</span>
                        <span className="text-slate-400 mx-2">|</span>
                        <span className="text-xs text-slate-600 italic">{renderEditable(`education.${i}.institution`, edu.institution)}</span>
                      </div>
                      <span className="text-xs font-bold text-slate-500 whitespace-nowrap">{renderEditable(`education.${i}.year`, edu.year)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {data.skills && data.skills.length > 0 && (
            <section style={{ breakInside: 'avoid' }}>
              <h2 className="text-sm font-bold uppercase tracking-widest text-slate-900 border-b-2 border-blue-900 pb-1 mb-3">Key Skills</h2>
              <div className="flex flex-wrap gap-2 pt-1">
                {data.skills.map((skill, i) => (
                  <span key={i} className="bg-slate-50 text-slate-800 text-xs px-3 py-1 rounded-full font-bold border border-slate-200 hover:bg-blue-50 hover:text-blue-900 transition-colors duration-150">{skill}</span>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    );
  };

  const TemplateAtsModern = ({ data }) => {
    return (
      <div style={{ width: '210mm', minHeight: '297mm', WebkitPrintColorAdjust: 'exact' }} className="shadow-2xl bg-white text-slate-900 font-sans resume-document flex mx-auto overflow-hidden">
        {/* Left Sidebar */}
        <div style={{ backgroundColor: '#f0fdfa', WebkitPrintColorAdjust: 'exact' }} className="w-[30%] p-10 border-r border-teal-100 flex flex-col justify-between">
          <div className="space-y-8">
            {/* Contact details */}
            <section>
              <h2 className="text-xs font-extrabold uppercase tracking-[0.2em] text-teal-800 border-b border-teal-200 pb-2 mb-4">Contact</h2>
              <div className="space-y-3.5 text-xs text-slate-700">
                {data.email && (
                  <div className="flex items-start gap-2">
                    <Mail className="w-3.5 h-3.5 text-teal-600 flex-shrink-0 mt-0.5" />
                    <span className="break-all">{renderEditable('email', data.email)}</span>
                  </div>
                )}
                {data.phone && (
                  <div className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-teal-600 flex-shrink-0" />
                    <span>{renderEditable('phone', data.phone)}</span>
                  </div>
                )}
                {data.address && (
                  <div className="flex items-start gap-2">
                    <MapPin className="w-3.5 h-3.5 text-teal-600 flex-shrink-0 mt-0.5" />
                    <span>{renderEditable('address', data.address)}</span>
                  </div>
                )}
                {data.linkedin && (
                  <div className="flex items-start gap-2">
                    <Globe className="w-3.5 h-3.5 text-teal-600 flex-shrink-0 mt-0.5" />
                    <span className="break-all">{renderEditable('linkedin', data.linkedin)}</span>
                  </div>
                )}
                {data.github && (
                  <div className="flex items-start gap-2">
                    <Globe className="w-3.5 h-3.5 text-teal-600 flex-shrink-0 mt-0.5" />
                    <span className="break-all">{renderEditable('github', data.github)}</span>
                  </div>
                )}
              </div>
            </section>

            {/* Skills */}
            {data.skills && data.skills.length > 0 && (
              <section>
                <h2 className="text-xs font-extrabold uppercase tracking-[0.2em] text-teal-800 border-b border-teal-200 pb-2 mb-4">Skills</h2>
                <div className="flex flex-col gap-2">
                  {data.skills.map((skill, i) => (
                    <div key={i} className="text-xs font-semibold text-slate-700 flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-teal-600 rounded-full flex-shrink-0"></div>
                      <span>{skill}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
          
          <div className="text-[10px] text-teal-800/60 font-bold tracking-widest uppercase">
            BetterCV ATS Modern
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 p-12 space-y-8">
          <div>
            <h1 className="text-4xl font-black text-slate-900 tracking-tight leading-none mb-2">{renderEditable('name', data.name)}</h1>
            <p className="text-lg font-bold text-teal-700 uppercase tracking-widest">{renderEditable('title', data.title)}</p>
          </div>

          {data.summary && (
            <section>
              <h2 className="text-xs font-extrabold uppercase tracking-[0.2em] text-slate-400 mb-3">About Me</h2>
              <p className="text-xs leading-relaxed text-slate-700">{renderEditable('summary', data.summary)}</p>
            </section>
          )}

          {data.experience && data.experience.length > 0 && (
            <section>
              <div className="flex justify-between items-baseline mb-4">
                <h2 className="text-xs font-extrabold uppercase tracking-[0.2em] text-slate-400">Work Experience</h2>
                {isEditingInline && (
                  <button onClick={() => addItem('experience')} className="text-[10px] bg-teal-50 text-teal-700 px-2 py-0.5 rounded font-black uppercase tracking-wider no-print hover:bg-teal-100 transition-colors">
                    + Add Role
                  </button>
                )}
              </div>
              <div className="space-y-6">
                {data.experience.map((exp, i) => (
                  <div key={i} className="relative group" style={{ breakInside: 'avoid' }}>
                    {isEditingInline && (
                      <button onClick={() => removeItem('experience', i)} className="absolute -left-6 top-1 opacity-0 group-hover:opacity-100 text-red-500 transition-opacity"><Trash2 className="w-4 h-4" /></button>
                    )}
                    <div className="flex justify-between items-baseline mb-1">
                      <h3 className="font-extrabold text-sm text-slate-900">{renderEditable(`experience.${i}.title`, exp.title)}</h3>
                      <span className="text-[11px] font-bold text-teal-700 whitespace-nowrap">{renderEditable(`experience.${i}.dates`, exp.dates)}</span>
                    </div>
                    <p className="text-xs font-bold text-slate-500 mb-2">{renderEditable(`experience.${i}.company`, exp.company)}</p>
                    <div className="text-xs leading-relaxed text-slate-600 whitespace-pre-wrap pl-3 border-l border-slate-200">
                      {renderEditable(`experience.${i}.description`, exp.description)}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {data.education && data.education.length > 0 && (
            <section>
              <div className="flex justify-between items-baseline mb-4">
                <h2 className="text-xs font-extrabold uppercase tracking-[0.2em] text-slate-400">Education</h2>
                {isEditingInline && (
                  <button onClick={() => addItem('education')} className="text-[10px] bg-teal-50 text-teal-700 px-2 py-0.5 rounded font-black uppercase tracking-wider no-print hover:bg-teal-100 transition-colors">
                    + Add Education
                  </button>
                )}
              </div>
              <div className="space-y-4">
                {data.education.map((edu, i) => (
                  <div key={i} className="relative group" style={{ breakInside: 'avoid' }}>
                    {isEditingInline && (
                      <button onClick={() => removeItem('education', i)} className="absolute -left-6 top-1 opacity-0 group-hover:opacity-100 text-red-500 transition-opacity"><Trash2 className="w-4 h-4" /></button>
                    )}
                    <div className="flex justify-between items-baseline">
                      <div>
                        <h4 className="font-bold text-xs text-slate-900">{renderEditable(`education.${i}.degree`, edu.degree)}</h4>
                        <p className="text-[11px] text-slate-500">{renderEditable(`education.${i}.institution`, edu.institution)}</p>
                      </div>
                      <span className="text-[11px] font-bold text-teal-700 whitespace-nowrap">{renderEditable(`education.${i}.year`, edu.year)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    );
  };

  const TemplateAtsCompact = ({ data }) => {
    return (
      <div style={{ width: '210mm', minHeight: '297mm', WebkitPrintColorAdjust: 'exact' }} className="shadow-2xl bg-white text-slate-900 font-sans resume-document p-10 mx-auto tracking-tight leading-tight">
        <div className="border-b border-slate-300 pb-3 mb-4">
          <h1 className="text-3xl font-black tracking-tighter text-slate-900 leading-none mb-1">{renderEditable('name', data.name)}</h1>
          <p className="text-sm font-bold text-slate-700 uppercase tracking-wide mb-2">{renderEditable('title', data.title)}</p>
          <div className="flex flex-wrap gap-x-3 gap-y-0.5 text-xs text-slate-500 font-medium">
            {data.email && <span>{renderEditable('email', data.email)}</span>}
            {(data.phone || data.address || data.linkedin || data.github) && <span className="text-slate-300">•</span>}
            {data.phone && <span>{renderEditable('phone', data.phone)}</span>}
            {(data.address || data.linkedin || data.github) && <span className="text-slate-300">•</span>}
            {data.address && <span>{renderEditable('address', data.address)}</span>}
            {(data.linkedin || data.github) && <span className="text-slate-300">•</span>}
            {data.linkedin && <span>{renderEditable('linkedin', data.linkedin)}</span>}
            {data.github && <span className="text-slate-300">•</span>}
            {data.github && <span>{renderEditable('github', data.github)}</span>}
          </div>
        </div>

        <div className="space-y-4">
          {data.summary && (
            <section>
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-800 border-b border-slate-200 pb-0.5 mb-2">Professional Summary</h2>
              <p className="text-[11px] leading-relaxed text-slate-600">{renderEditable('summary', data.summary)}</p>
            </section>
          )}

          {data.experience && data.experience.length > 0 && (
            <section>
              <div className="flex justify-between items-baseline border-b border-slate-200 pb-0.5 mb-2">
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-800">Professional Experience</h2>
                {isEditingInline && (
                  <button onClick={() => addItem('experience')} className="text-[9px] bg-slate-50 text-slate-700 px-1.5 py-0.5 rounded font-bold border border-slate-200 no-print hover:bg-slate-100 transition-colors">
                    + Add
                  </button>
                )}
              </div>
              <div className="space-y-3">
                {data.experience.map((exp, i) => (
                  <div key={i} className="relative group" style={{ breakInside: 'avoid' }}>
                    {isEditingInline && (
                      <button onClick={() => removeItem('experience', i)} className="absolute -left-6 top-1 opacity-0 group-hover:opacity-100 text-red-500 transition-opacity"><Trash2 className="w-3.5 h-3.5" /></button>
                    )}
                    <div className="flex justify-between items-baseline mb-0.5">
                      <div>
                        <span className="font-extrabold text-xs text-slate-900">{renderEditable(`experience.${i}.title`, exp.title)}</span>
                        <span className="text-slate-400 mx-1.5">|</span>
                        <span className="font-bold text-xs text-slate-600">{renderEditable(`experience.${i}.company`, exp.company)}</span>
                      </div>
                      <span className="text-[11px] font-bold text-slate-500 whitespace-nowrap">{renderEditable(`experience.${i}.dates`, exp.dates)}</span>
                    </div>
                    <div className="text-[11px] leading-relaxed text-slate-600 whitespace-pre-wrap pl-2 border-l border-slate-100">
                      {renderEditable(`experience.${i}.description`, exp.description)}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {data.education && data.education.length > 0 && (
            <section>
              <div className="flex justify-between items-baseline border-b border-slate-200 pb-0.5 mb-2">
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-800">Education</h2>
                {isEditingInline && (
                  <button onClick={() => addItem('education')} className="text-[9px] bg-slate-50 text-slate-700 px-1.5 py-0.5 rounded font-bold border border-slate-200 no-print hover:bg-slate-100 transition-colors">
                    + Add
                  </button>
                )}
              </div>
              <div className="space-y-2">
                {data.education.map((edu, i) => (
                  <div key={i} className="relative group" style={{ breakInside: 'avoid' }}>
                    {isEditingInline && (
                      <button onClick={() => removeItem('education', i)} className="absolute -left-6 top-1 opacity-0 group-hover:opacity-100 text-red-500 transition-opacity"><Trash2 className="w-3.5 h-3.5" /></button>
                    )}
                    <div className="flex justify-between items-baseline">
                      <div>
                        <span className="font-bold text-xs text-slate-900">{renderEditable(`education.${i}.degree`, edu.degree)}</span>
                        <span className="text-slate-400 mx-1.5">|</span>
                        <span className="text-[11px] text-slate-600 italic">{renderEditable(`education.${i}.institution`, edu.institution)}</span>
                      </div>
                      <span className="text-[11px] font-bold text-slate-500 whitespace-nowrap">{renderEditable(`education.${i}.year`, edu.year)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {data.skills && data.skills.length > 0 && (
            <section style={{ breakInside: 'avoid' }}>
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-800 border-b border-slate-200 pb-0.5 mb-2">Skills</h2>
              <div className="flex flex-wrap gap-x-2 gap-y-1 text-xs text-slate-700 pt-0.5">
                {data.skills.map((skill, i) => (
                  <span key={i} className="bg-slate-50 text-slate-800 text-[10px] px-2 py-0.5 rounded border border-slate-200/80 font-bold">{skill}</span>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    );
  };

  const TemplateAtsElegant = ({ data }) => {
    return (
      <div style={{ width: '210mm', minHeight: '297mm', WebkitPrintColorAdjust: 'exact' }} className="shadow-2xl bg-white text-slate-900 font-serif resume-document p-16 mx-auto">
        <div className="text-center mb-8 border-b-4 border-double border-red-950 pb-6">
          <h1 className="text-3xl font-extrabold tracking-wide text-red-950 mb-1">{renderEditable('name', data.name)}</h1>
          <p className="text-sm font-semibold italic text-slate-700 uppercase tracking-widest mb-3">{renderEditable('title', data.title)}</p>
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs text-slate-600 italic">
            {data.email && <span>{renderEditable('email', data.email)}</span>}
            {data.phone && <span>• {renderEditable('phone', data.phone)}</span>}
            {data.address && <span>• {renderEditable('address', data.address)}</span>}
            {data.linkedin && <span>• {renderEditable('linkedin', data.linkedin)}</span>}
            {data.github && <span>• {renderEditable('github', data.github)}</span>}
          </div>
        </div>

        <div className="space-y-6">
          {data.summary && (
            <section>
              <h2 className="text-sm font-extrabold uppercase tracking-widest text-red-950 border-b border-slate-300 pb-1 mb-3">Professional Statement</h2>
              <p className="text-xs leading-relaxed text-slate-700 italic">{renderEditable('summary', data.summary)}</p>
            </section>
          )}

          {data.experience && data.experience.length > 0 && (
            <section>
              <div className="flex justify-between items-baseline border-b border-slate-300 pb-1 mb-3">
                <h2 className="text-sm font-extrabold uppercase tracking-widest text-red-950">Professional History</h2>
                {isEditingInline && (
                  <button onClick={() => addItem('experience')} className="text-[10px] text-red-900 hover:text-red-950 px-2 py-0.5 rounded font-black uppercase tracking-wider no-print bg-red-50 hover:bg-red-100 transition-colors">
                    + Add Position
                  </button>
                )}
              </div>
              <div className="space-y-5">
                {data.experience.map((exp, i) => (
                  <div key={i} className="relative group" style={{ breakInside: 'avoid' }}>
                    {isEditingInline && (
                      <button onClick={() => removeItem('experience', i)} className="absolute -left-6 top-1 opacity-0 group-hover:opacity-100 text-red-500 transition-opacity"><Trash2 className="w-4 h-4" /></button>
                    )}
                    <div className="flex justify-between items-baseline mb-1">
                      <div>
                        <span className="font-extrabold text-sm text-slate-900">{renderEditable(`experience.${i}.title`, exp.title)}</span>
                        <span className="text-slate-400 mx-2">—</span>
                        <span className="font-bold text-xs text-red-950 italic">{renderEditable(`experience.${i}.company`, exp.company)}</span>
                      </div>
                      <span className="text-xs font-bold text-slate-500 whitespace-nowrap italic">{renderEditable(`experience.${i}.dates`, exp.dates)}</span>
                    </div>
                    <div className="text-xs leading-relaxed text-slate-700 whitespace-pre-wrap pl-3 border-l-2 border-red-50/50">
                      {renderEditable(`experience.${i}.description`, exp.description)}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {data.education && data.education.length > 0 && (
            <section>
              <div className="flex justify-between items-baseline border-b border-slate-300 pb-1 mb-3">
                <h2 className="text-sm font-extrabold uppercase tracking-widest text-red-950">Academic History</h2>
                {isEditingInline && (
                  <button onClick={() => addItem('education')} className="text-[10px] text-red-900 hover:text-red-950 px-2 py-0.5 rounded font-black uppercase tracking-wider no-print bg-red-50 hover:bg-red-100 transition-colors">
                    + Add Degree
                  </button>
                )}
              </div>
              <div className="space-y-4">
                {data.education.map((edu, i) => (
                  <div key={i} className="relative group" style={{ breakInside: 'avoid' }}>
                    {isEditingInline && (
                      <button onClick={() => removeItem('education', i)} className="absolute -left-6 top-1 opacity-0 group-hover:opacity-100 text-red-500 transition-opacity"><Trash2 className="w-4 h-4" /></button>
                    )}
                    <div className="flex justify-between items-baseline">
                      <div>
                        <span className="font-bold text-sm text-slate-900">{renderEditable(`education.${i}.degree`, edu.degree)}</span>
                        <span className="text-slate-400 mx-2">—</span>
                        <span className="text-xs text-slate-600 italic">{renderEditable(`education.${i}.institution`, edu.institution)}</span>
                      </div>
                      <span className="text-xs font-bold text-slate-500 whitespace-nowrap italic">{renderEditable(`education.${i}.year`, edu.year)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {data.skills && data.skills.length > 0 && (
            <section style={{ breakInside: 'avoid' }}>
              <h2 className="text-sm font-extrabold uppercase tracking-widest text-red-950 border-b border-slate-300 pb-1 mb-3">Expertise</h2>
              <div className="flex flex-wrap gap-2 pt-1">
                {data.skills.map((skill, i) => (
                  <span key={i} className="bg-red-50/20 text-red-950 text-xs px-3 py-1 rounded border border-red-900/10 font-bold hover:bg-red-50 transition-colors duration-150">{skill}</span>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    );
  };

  const GenericTemplate = ({ data, template }) => {
    const getStyles = () => {
      switch (template) {
        case 'executive': return {
          container: 'font-serif text-slate-900 bg-white',
          header: 'border-b-2 border-slate-900 pb-6 mb-8 text-center',
          name: 'text-3xl font-extrabold tracking-wide uppercase',
          title: 'text-base font-medium italic text-slate-700 mt-1',
          contact: 'flex flex-wrap justify-center gap-4 text-xs font-semibold text-slate-600 mt-2',
          sectionHeader: 'text-sm font-bold uppercase tracking-widest text-slate-900 border-b border-slate-900 pb-1 mb-4 mt-6',
          itemTitle: 'font-bold text-base text-slate-900',
          itemSubtitle: 'text-sm font-semibold text-slate-700',
          itemDate: 'text-xs font-bold text-slate-500',
          bodyText: 'text-sm leading-relaxed text-slate-700'
        };
        case 'modern': return {
          container: 'font-sans text-slate-800 bg-white tracking-wide',
          header: 'border-b border-slate-200 pb-6 mb-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-4',
          name: 'text-4xl font-extrabold text-slate-900 tracking-tight',
          title: 'text-lg font-bold text-cyan-600 mt-1',
          contact: 'flex flex-wrap gap-x-4 gap-y-1 text-xs font-medium text-slate-500',
          sectionHeader: 'text-xs font-extrabold uppercase tracking-[0.2em] text-cyan-600 border-b border-cyan-100 pb-2 mb-4 mt-8',
          itemTitle: 'font-extrabold text-base text-slate-900',
          itemSubtitle: 'text-xs font-semibold text-cyan-700',
          itemDate: 'text-xs font-bold text-slate-400',
          bodyText: 'text-xs leading-relaxed text-slate-600'
        };
        case 'bold': return {
          container: 'font-sans text-slate-900 bg-white',
          header: 'border-b-4 border-slate-900 pb-6 mb-8',
          name: 'text-5xl font-black tracking-tighter uppercase',
          title: 'text-xl font-black text-slate-800 uppercase tracking-wide mt-1',
          contact: 'flex flex-wrap gap-x-6 gap-y-1 text-sm font-bold text-slate-600 mt-2',
          sectionHeader: 'text-sm font-black uppercase tracking-widest text-slate-900 bg-slate-100 px-3 py-1.5 mb-4 mt-8 border-l-4 border-slate-900',
          itemTitle: 'font-bold text-base text-slate-900 uppercase',
          itemSubtitle: 'text-xs font-bold text-slate-500 uppercase tracking-wider',
          itemDate: 'text-xs font-black text-slate-700',
          bodyText: 'text-sm leading-relaxed text-slate-700'
        };
        case 'standard':
        default: return {
          container: 'font-sans text-slate-900 bg-white',
          header: 'border-b border-slate-300 pb-6 mb-8 text-left',
          name: 'text-3xl font-bold tracking-tight text-slate-900',
          title: 'text-md font-semibold text-slate-600 mt-1',
          contact: 'flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500 mt-2',
          sectionHeader: 'text-sm font-bold uppercase tracking-wider text-slate-800 border-b border-slate-300 pb-1 mb-4 mt-6',
          itemTitle: 'font-bold text-sm text-slate-900',
          itemSubtitle: 'text-xs font-medium text-slate-600',
          itemDate: 'text-xs text-slate-400',
          bodyText: 'text-xs leading-relaxed text-slate-700'
        };
      }
    };

    const s = getStyles();

    return (
      <div style={{ width: '210mm', minHeight: '297mm', WebkitPrintColorAdjust: 'exact' }} className={`shadow-2xl ${s.container} resume-document p-16 mx-auto`}>
        <div className={s.header}>
          <div>
            <h1 className={s.name}>{renderEditable('name', data.name)}</h1>
            <p className={s.title}>{renderEditable('title', data.title)}</p>
          </div>
          <div className={s.contact}>
            {data.email && <span>{renderEditable('email', data.email)}</span>}
            {data.phone && <span>• {renderEditable('phone', data.phone)}</span>}
            {data.address && <span>• {renderEditable('address', data.address)}</span>}
            {data.linkedin && <span>• {renderEditable('linkedin', data.linkedin)}</span>}
            {data.github && <span>• {renderEditable('github', data.github)}</span>}
          </div>
        </div>

        <div className="space-y-6">
          {data.summary && (
            <section>
              <h2 className={s.sectionHeader}>Professional Summary</h2>
              <p className={s.bodyText}>{renderEditable('summary', data.summary)}</p>
            </section>
          )}

          {data.experience && data.experience.length > 0 && (
            <section>
              <div className="flex justify-between items-baseline border-b border-slate-200 pb-1 mb-3">
                <h2 className={s.sectionHeader}>Professional Experience</h2>
                {isEditingInline && (
                  <button onClick={() => addItem('experience')} className="text-[10px] bg-slate-50 text-slate-700 px-2 py-0.5 rounded font-black uppercase tracking-wider no-print hover:bg-slate-100 transition-colors">
                    + Add Position
                  </button>
                )}
              </div>
              <div className="space-y-4">
                {data.experience.map((exp, i) => (
                  <div key={i} className="relative group" style={{ breakInside: 'avoid' }}>
                    {isEditingInline && (
                      <button onClick={() => removeItem('experience', i)} className="absolute -left-6 top-1 opacity-0 group-hover:opacity-100 text-red-500 transition-opacity"><Trash2 className="w-4 h-4" /></button>
                    )}
                    <div className="flex justify-between items-baseline mb-0.5">
                      <h3 className={s.itemTitle}>{renderEditable(`experience.${i}.title`, exp.title)}</h3>
                      <span className={s.itemDate}>{renderEditable(`experience.${i}.dates`, exp.dates)}</span>
                    </div>
                    <p className={s.itemSubtitle}>{renderEditable(`experience.${i}.company`, exp.company)}</p>
                    <p className={`${s.bodyText} mt-1 whitespace-pre-wrap pl-3 border-l border-slate-100`}>{renderEditable(`experience.${i}.description`, exp.description)}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {data.education && data.education.length > 0 && (
            <section>
              <div className="flex justify-between items-baseline border-b border-slate-200 pb-1 mb-3">
                <h2 className={s.sectionHeader}>Education</h2>
                {isEditingInline && (
                  <button onClick={() => addItem('education')} className="text-[10px] bg-slate-50 text-slate-700 px-2 py-0.5 rounded font-black uppercase tracking-wider no-print hover:bg-slate-100 transition-colors">
                    + Add Degree
                  </button>
                )}
              </div>
              <div className="space-y-3">
                {data.education.map((edu, i) => (
                  <div key={i} className="relative group" style={{ breakInside: 'avoid' }}>
                    {isEditingInline && (
                      <button onClick={() => removeItem('education', i)} className="absolute -left-6 top-1 opacity-0 group-hover:opacity-100 text-red-500 transition-opacity"><Trash2 className="w-4 h-4" /></button>
                    )}
                    <div className="flex justify-between items-baseline mb-0.5">
                      <h3 className={s.itemTitle}>{renderEditable(`education.${i}.degree`, edu.degree)}</h3>
                      <span className={s.itemDate}>{renderEditable(`education.${i}.year`, edu.year)}</span>
                    </div>
                    <p className={s.itemSubtitle}>{renderEditable(`education.${i}.institution`, edu.institution)}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {data.skills && data.skills.length > 0 && (
            <section style={{ breakInside: 'avoid' }}>
              <h2 className={s.sectionHeader}>Skills</h2>
              <div className="flex flex-wrap gap-2 pt-1">
                {data.skills.map((skill, i) => (
                  <span key={i} className="bg-slate-50 text-slate-800 text-xs px-2.5 py-1 rounded-md font-medium border border-slate-200">{skill}</span>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    );
  };

  const Template6 = ({ data }) => (
    <div style={{ width: '210mm', minHeight: '297mm', WebkitPrintColorAdjust: 'exact' }} className="shadow-2xl bg-[#FFFBF0] text-gray-900 font-serif resume-document p-12 mx-auto">
      <div className="text-center mb-10 pb-10 border-b border-orange-200">
        <h1 className="text-4xl font-bold text-orange-900 mb-2">{renderEditable('name', data.name)}</h1>
        <p className="text-lg text-orange-700 italic">{renderEditable('title', data.title)}</p>
      </div>
      <div className="grid grid-cols-3 gap-10">
        <div className="col-span-1 border-r border-orange-100 pr-8 space-y-8">
          <section>
            <h2 className="text-xs font-bold uppercase tracking-widest text-orange-800 mb-4">Contact</h2>
            <div className="space-y-3 text-sm text-orange-900/70">
              <p className="flex items-center gap-2"><Mail className="w-3 h-3" /> {renderEditable('email', data.email)}</p>
              <p className="flex items-center gap-2"><Phone className="w-3 h-3" /> {renderEditable('phone', data.phone)}</p>
              <p className="flex items-center gap-2"><MapPin className="w-3 h-3" /> {renderEditable('address', data.address)}</p>
            </div>
          </section>
          <section>
            <h2 className="text-xs font-bold uppercase tracking-widest text-orange-800 mb-4">Skills</h2>
            <div className="flex flex-wrap gap-2">
              {(data.skills || []).map((s, i) => <span key={i} className="bg-orange-100 text-orange-800 px-2 py-1 rounded text-[10px] font-bold">{s}</span>)}
            </div>
          </section>
        </div>
        <div className="col-span-2 space-y-10">
          <section>
            <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-orange-800 mb-6 flex items-center gap-3">
              Experience <div className="flex-1 h-px bg-orange-100"></div>
            </h2>
            <div className="space-y-8">
              {(data.experience || []).map((exp, i) => (
                <div key={i} className="relative group">
                  {isEditingInline && (
                    <button onClick={() => removeItem('experience', i)} className="absolute -left-6 top-1 opacity-0 group-hover:opacity-100 text-red-500 transition-opacity"><Trash2 className="w-4 h-4" /></button>
                  )}
                  <h3 className="font-bold text-base text-orange-900">{renderEditable(`experience.${i}.title`, exp.title)}</h3>
                  <div className="flex justify-between text-xs text-orange-700/60 mb-2">
                    <span>{renderEditable(`experience.${i}.company`, exp.company)}</span>
                    <span>{renderEditable(`experience.${i}.dates`, exp.dates)}</span>
                  </div>
                  <p className="text-sm leading-relaxed text-orange-900/80">{renderEditable(`experience.${i}.description`, exp.description)}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );

  const Template9 = ({ data }) => (
    <div
      style={{ width: '210mm', minHeight: '297mm', backgroundColor: '#1A1A1A', color: 'white', WebkitPrintColorAdjust: 'exact' }}
      className="shadow-2xl font-sans resume-document overflow-hidden mx-auto"
    >
      <div
        style={{ background: 'linear-gradient(to right, #9333ea, #db2777, #ea580c)', WebkitPrintColorAdjust: 'exact' }}
        className="h-64 p-12 flex flex-col justify-end"
      >
        <h1 className="text-6xl font-black tracking-tighter mb-2">{renderEditable('name', data.name)}</h1>
        <p className="text-xl font-bold opacity-90">{renderEditable('title', data.title)}</p>
      </div>
      <div className="p-12 grid grid-cols-12 gap-12">
        <div className="col-span-4 space-y-10">
          <section>
            <h2 style={{ color: '#ec4899', WebkitPrintColorAdjust: 'exact' }} className="text-xs font-black uppercase tracking-[0.3em] mb-6">Contact</h2>
            <div className="space-y-4 text-sm font-medium text-gray-400">
              <p>{renderEditable('email', data.email)}</p>
              <p>{renderEditable('phone', data.phone)}</p>
            </div>
          </section>
          <section>
            <h2 style={{ color: '#ec4899', WebkitPrintColorAdjust: 'exact' }} className="text-xs font-black uppercase tracking-[0.3em] mb-6">Skills</h2>
            <div className="flex flex-wrap gap-2">
              {(data.skills || []).map((s, i) => (
                <span key={i} style={{ backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', WebkitPrintColorAdjust: 'exact' }} className="px-3 py-1 rounded text-xs">
                  {s}
                </span>
              ))}
            </div>
          </section>
        </div>
        <div className="col-span-8 space-y-12 text-gray-300">
          {data.summary && (
            <section>
              <h2 className="text-2xl font-black mb-6 flex items-center gap-4">
                Profile <div style={{ backgroundColor: 'rgba(255,255,255,0.1)', WebkitPrintColorAdjust: 'exact' }} className="flex-1 h-px"></div>
              </h2>
              <p className="text-sm leading-relaxed opacity-70 italic">{renderEditable('summary', data.summary)}</p>
            </section>
          )}

          <section>
            <h2 className="text-2xl font-black mb-6 flex items-center gap-4">
              Experience <div style={{ backgroundColor: 'rgba(255,255,255,0.1)', WebkitPrintColorAdjust: 'exact' }} className="flex-1 h-px"></div>
            </h2>
            <div className="space-y-8">
              {(data.experience || []).map((exp, i) => (
                <div key={i} style={{ breakInside: 'avoid' }} className="group relative">
                  {isEditingInline && (
                    <button onClick={() => removeItem('experience', i)} className="absolute -left-6 top-1 opacity-0 group-hover:opacity-100 text-red-400 transition-opacity"><Trash2 className="w-4 h-4" /></button>
                  )}
                  <h3 className="text-lg font-bold text-white mb-1">{renderEditable(`experience.${i}.title`, exp.title)}</h3>
                  <div style={{ color: '#ec4899', WebkitPrintColorAdjust: 'exact' }} className="flex justify-between text-xs font-bold mb-4">
                    <span>{renderEditable(`experience.${i}.company`, exp.company)}</span>
                    <span>{renderEditable(`experience.${i}.dates`, exp.dates)}</span>
                  </div>
                  <p className="text-sm leading-relaxed opacity-70 italic border-l-2 border-pink-500/30 pl-4">{renderEditable(`experience.${i}.description`, exp.description)}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-black mb-6 flex items-center gap-4">
              Education <div style={{ backgroundColor: 'rgba(255,255,255,0.1)', WebkitPrintColorAdjust: 'exact' }} className="flex-1 h-px"></div>
            </h2>
            <div className="space-y-6">
              {(data.education || []).map((edu, i) => (
                <div key={i} style={{ breakInside: 'avoid' }}>
                  <h3 className="text-lg font-bold text-white mb-1">{renderEditable(`education.${i}.institution`, edu.institution)}</h3>
                  <div style={{ color: '#ec4899', WebkitPrintColorAdjust: 'exact' }} className="flex justify-between text-xs font-bold">
                    <span>{renderEditable(`education.${i}.degree`, edu.degree)}</span>
                    <span>{renderEditable(`education.${i}.year`, edu.year)}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );

  const Template11 = ({ data }) => (
    <div style={{ width: '210mm', minHeight: '297mm', WebkitPrintColorAdjust: 'exact' }} className="shadow-2xl bg-white text-black font-serif resume-document p-16 mx-auto">
      <div className="text-center border-b-2 border-black pb-8 mb-10">
        <h1 className="text-3xl font-bold uppercase tracking-tight mb-2">{renderEditable('name', data.name)}</h1>
        <div className="flex justify-center gap-4 text-xs font-medium italic">
          <span>{renderEditable('address', data.address)}</span> | <span>{renderEditable('phone', data.phone)}</span> | <span>{renderEditable('email', data.email)}</span>
        </div>
      </div>
      <div className="space-y-10">
        <section>
          <h2 className="text-base font-bold uppercase tracking-widest border-b border-gray-300 mb-6">Academic Background</h2>
          <div className="space-y-6">
            {(data.education || []).map((edu, i) => (
              <div key={i} className="flex gap-10">
                <div className="w-24 flex-shrink-0 font-bold text-sm">{renderEditable(`education.${i}.year`, edu.year)}</div>
                <div className="flex-1">
                  <p className="font-bold text-base">{renderEditable(`education.${i}.institution`, edu.institution)}</p>
                  <p className="text-sm italic">{renderEditable(`education.${i}.degree`, edu.degree)}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
        <section>
          <h2 className="text-base font-bold uppercase tracking-widest border-b border-gray-300 mb-6">Professional Appointments</h2>
          <div className="space-y-8">
            {(data.experience || []).map((exp, i) => (
              <div key={i} className="flex gap-10 group relative">
                {isEditingInline && (
                  <button onClick={() => removeItem('experience', i)} className="absolute -left-6 top-1 opacity-0 group-hover:opacity-100 text-red-500 transition-opacity"><Trash2 className="w-4 h-4" /></button>
                )}
                <div className="w-24 flex-shrink-0 font-bold text-sm text-gray-500">{renderEditable(`experience.${i}.dates`, exp.dates)}</div>
                <div className="flex-1">
                  <p className="font-bold text-base">{renderEditable(`experience.${i}.title`, exp.title)}</p>
                  <p className="text-sm font-bold text-gray-800 mb-2 uppercase tracking-tighter">{renderEditable(`experience.${i}.company`, exp.company)}</p>
                  <div className="text-sm leading-relaxed text-gray-700 italic border-l border-gray-200 pl-4">{renderEditable(`experience.${i}.description`, exp.description)}</div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );

  const ResumePreview = ({ data, template }) => {
    switch (template) {
      case 'better_ats_classic': return <TemplateAtsClassic data={data} />;
      case 'better_ats_modern': return <TemplateAtsModern data={data} />;
      case 'better_ats_compact': return <TemplateAtsCompact data={data} />;
      case 'better_ats_elegant': return <TemplateAtsElegant data={data} />;
      case 'template4': return <Template4 data={data} />;
      case 'template3': return <Template3 data={data} />;
      case 'template2': return <Template2 data={data} />;
      case 'template1': return <Template1 data={data} />;
      case 'template5': return <Template5 data={data} />;
      case 'template6': return <Template6 data={data} />;
      case 'template7': return <Template7 data={data} />;
      case 'template8': return <Template8 data={data} />;
      case 'template9': return <Template9 data={data} />;
      case 'template10': return <Template10 data={data} />;
      case 'template11': return <Template11 data={data} />;
      case 'executive':
      case 'modern':
      case 'bold':
      case 'standard':
        return <GenericTemplate data={data} template={template} />;
      default:
        if (template.startsWith('adv_')) {
          const advTpl = ADVANCED_TEMPLATES.find(t => t.id === template);
          if (advTpl) {
            return (
              <DynamicTemplate
                data={data}
                config={advTpl.config}
                isEditingInline={isEditingInline}
                updateField={updateField}
                updateArrayField={updateArrayField}
                typos={typos}
              />
            );
          }
        }
        return <Template4 data={data} />;
    }
  };

  return (
    <>
      <div className={`glass-strong rounded-3xl border border-white/10 overflow-hidden flex flex-col md:flex-row ${isFullScreen ? 'h-[calc(100vh-64px)] rounded-none border-none' : 'min-h-[60vh] md:h-[85vh]'}`}>
        <style dangerouslySetInnerHTML={{
          __html: `
        .spell-error {
          text-decoration: underline wavy #ff4b4b !important;
          text-decoration-skip-ink: none;
          cursor: help;
        }
        @media print {
          .spell-error {
            text-decoration: none !important;
            border-bottom: none !important;
            background: transparent !important;
          }
        }
      `}} />
        {/* Sidebar */}
        <div className={`w-full md:w-80 border-b md:border-b-0 md:border-r border-white/10 flex flex-col bg-slate-900/50 sidebar no-print ${isFullScreen ? 'max-h-none' : 'max-h-[500px] md:max-h-none'}`}>
          <div className="p-4 border-b border-white/10 flex space-x-2 overflow-x-auto no-scrollbar whitespace-nowrap">
            <button onClick={() => setActiveTab('templates')} className={`flex-1 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'templates' ? 'bg-cyan-500 text-white' : 'bg-white/5 text-gray-400 hover:bg-white/10'}`}>Templates</button>
            <button onClick={() => setActiveTab('edit')} className={`flex-1 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'edit' ? 'bg-purple-500 text-white' : 'bg-white/5 text-gray-400 hover:bg-white/10'}`}>Data</button>
            <button onClick={() => setActiveTab('analysis')} className={`flex-1 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all relative ${activeTab === 'analysis' ? 'bg-orange-500 text-white' : 'bg-white/5 text-gray-400 hover:bg-white/10'}`}>
              Review
              {typos.length > 0 && <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-slate-900 animate-pulse" />}
            </button>
            <button onClick={() => setActiveTab('ai')} className={`flex-1 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'ai' ? 'bg-gradient-to-r from-pink-500 to-rose-600 text-white' : 'bg-white/5 text-gray-400 hover:bg-white/10'}`}>
              AI Magic
            </button>
          </div>

          {activeTab === 'templates' && (
            <div className="px-4 py-3 bg-white/5 border-b border-white/10">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search 100+ templates..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-slate-800 border border-white/10 rounded-xl pl-10 pr-4 py-2 text-xs text-white focus:ring-1 focus:ring-cyan-500 outline-none transition-all"
                />
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
                  <LayoutTemplate className="w-4 h-4" />
                </div>
              </div>
            </div>
          )}

          <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
            {activeTab === 'templates' && (
              <div className="grid grid-cols-2 gap-3">
                {filteredTemplates.length > 0 ? (
                  filteredTemplates.map(tpl => (
                    <button
                      key={tpl.id}
                      onClick={() => setSelectedTemplate(tpl.id)}
                      className={`group relative p-3 rounded-2xl border transition-all text-left overflow-hidden ${selectedTemplate === tpl.id ? 'bg-white/10 border-cyan-500 shadow-[0_0_15px_rgba(6,182,212,0.2)]' : 'bg-white/5 border-white/10 hover:border-white/20'}`}
                    >
                      <div className="flex flex-col h-full">
                        <div className="mb-2 w-full aspect-[3/4] bg-white rounded-lg overflow-hidden relative border border-white/10 shadow-inner group-hover:scale-105 transition-transform">
                          <TemplateThumbnail tpl={tpl} />
                          {selectedTemplate === tpl.id && (
                            <div className="absolute inset-0 bg-cyan-500/10 border-2 border-cyan-500 rounded-lg"></div>
                          )}
                        </div>
                        <h4 className={`text-[10px] font-black uppercase tracking-tighter mb-1 line-clamp-1 ${selectedTemplate === tpl.id ? 'text-cyan-400' : 'text-white'}`}>{tpl.name}</h4>
                        <div className="h-0.5 w-full bg-white/10 rounded-full overflow-hidden mt-auto">
                          {selectedTemplate === tpl.id && <motion.div layoutId="tpl-active" className="h-full bg-cyan-500" initial={{ width: 0 }} animate={{ width: '100%' }} />}
                        </div>
                      </div>
                    </button>
                  ))
                ) : (
                  <div className="col-span-2 py-10 text-center">
                    <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-3">
                      <LayoutTemplate className="w-6 h-6 text-gray-600" />
                    </div>
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">No templates found</p>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'ai' && (
              <div className="space-y-6">
                <div className="p-6 bg-gradient-to-br from-pink-500/20 to-rose-500/20 border border-pink-500/30 rounded-3xl text-center relative overflow-hidden group">
                  <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
                  <Sparkles className="w-10 h-10 text-pink-500 mx-auto mb-3 animate-pulse" />
                  <h3 className="text-lg font-black text-white mb-2 uppercase tracking-tight">AI Assistant</h3>
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Build your resume in seconds</p>
                </div>

                {isGeneratingAI ? (
                  <div className="p-12 text-center space-y-4">
                    <div className="w-16 h-16 border-4 border-pink-500/20 border-t-pink-500 rounded-full animate-spin mx-auto"></div>
                    <p className="text-xs font-black text-pink-500 uppercase animate-pulse">Generating Magic...</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <h3 className="text-[10px] font-black text-gray-500 uppercase tracking-widest border-b border-white/10 pb-2">Choose your path</h3>
                    {['Software Engineer', 'Digital Marketing', 'Sales Executive'].map((role) => (
                      <div key={role} className="p-4 bg-white/5 border border-white/10 rounded-2xl space-y-3">
                        <div className="font-bold text-white text-sm">{role}</div>
                        <div className="flex gap-2">
                          <button onClick={() => aiGenerate('summary', role)} className="flex-1 bg-pink-500/10 hover:bg-pink-500/20 text-pink-400 text-[10px] font-black uppercase tracking-tighter py-2 rounded-xl transition-all flex items-center justify-center gap-1">
                            <Wand2 className="w-3 h-3" /> Summary
                          </button>
                          <button onClick={() => aiGenerate('experience', role)} className="flex-1 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 text-[10px] font-black uppercase tracking-tighter py-2 rounded-xl transition-all flex items-center justify-center gap-1">
                            <Zap className="w-3 h-3" /> Experience
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'analysis' && (
              <div className="space-y-6">
                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-white/5 p-4 rounded-2xl border border-white/10 text-center">
                    <div className="text-xl font-black text-cyan-400 mb-1">{scores.grammar}%</div>
                    <div className="text-[8px] font-black text-gray-500 uppercase tracking-widest">Grammar</div>
                  </div>
                  <div className="bg-white/5 p-4 rounded-2xl border border-white/10 text-center">
                    <div className="text-xl font-black text-orange-500 mb-1">{scores.spelling}%</div>
                    <div className="text-[8px] font-black text-gray-500 uppercase tracking-widest">Spelling</div>
                  </div>
                  <div className="bg-white/5 p-4 rounded-2xl border border-white/10 text-center">
                    <div className="text-xl font-black text-green-400 mb-1">{scores.readability}%</div>
                    <div className="text-[8px] font-black text-gray-500 uppercase tracking-widest">Readability</div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-[10px] font-black text-gray-500 uppercase tracking-widest border-b border-white/10 pb-2">Detected Issues</h3>
                  {typos.length === 0 ? (
                    <div className="p-8 text-center bg-green-500/5 rounded-2xl border border-green-500/20">
                      <div className="w-10 h-10 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
                        <CheckCircle2 className="w-5 h-5 text-green-500" />
                      </div>
                      <p className="text-xs font-bold text-green-500 uppercase tracking-widest">Everything looks perfect!</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {typos.map((t, i) => (
                        <div key={i} className="p-4 bg-white/5 border border-white/10 rounded-2xl group hover:border-orange-500/30 transition-all">
                          <div className="flex justify-between items-start mb-2">
                            <div className="text-red-400 font-black text-xs uppercase tracking-tighter line-through opacity-50">"{t.word}"</div>
                            <span className={`text-[8px] font-black uppercase px-2 py-0.5 rounded-full ${t.type === 'misspelling' ? 'bg-orange-500/20 text-orange-500' : 'bg-blue-500/20 text-blue-500'}`}>
                              {t.type === 'misspelling' ? 'Spelling' : 'Grammar'}
                            </span>
                          </div>
                          <div className="text-green-400 font-black text-sm tracking-tight flex items-center gap-2">
                            <Edit3 className="w-3 h-3" /> {t.suggestion}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'edit' && (
              <div className="space-y-8 pb-20">
                {/* Basic & Contact */}
                <div className="space-y-4">
                  <h3 className="text-[10px] font-black text-cyan-500 uppercase tracking-[0.2em] border-b border-white/10 pb-2">Personal & Contact</h3>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="col-span-2">
                      <label className="text-[9px] text-gray-500 uppercase font-bold ml-1">Full Name</label>
                      <input type="text" value={resumeData.name} onChange={e => updateField('name', e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm text-white focus:ring-1 focus:ring-cyan-500 outline-none" />
                    </div>
                    <div className="col-span-2">
                      <label className="text-[9px] text-gray-500 uppercase font-bold ml-1">Job Title</label>
                      <input type="text" value={resumeData.title} onChange={e => updateField('title', e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm text-white focus:ring-1 focus:ring-cyan-500 outline-none" />
                    </div>
                    <div>
                      <label className="text-[9px] text-gray-500 uppercase font-bold ml-1">Email</label>
                      <input type="text" value={resumeData.email} onChange={e => updateField('email', e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white" />
                    </div>
                    <div>
                      <label className="text-[9px] text-gray-500 uppercase font-bold ml-1">Phone</label>
                      <input type="text" value={resumeData.phone} onChange={e => updateField('phone', e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white" />
                    </div>
                    <div className="col-span-2">
                      <label className="text-[9px] text-gray-500 uppercase font-bold ml-1">Address</label>
                      <input type="text" value={resumeData.address} onChange={e => updateField('address', e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white" />
                    </div>
                    <div>
                      <label className="text-[9px] text-gray-500 uppercase font-bold ml-1">LinkedIn</label>
                      <input type="text" value={resumeData.linkedin || ''} onChange={e => updateField('linkedin', e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white" placeholder="linkedin.com/in/..." />
                    </div>
                    <div>
                      <label className="text-[9px] text-gray-500 uppercase font-bold ml-1">GitHub</label>
                      <input type="text" value={resumeData.github || ''} onChange={e => updateField('github', e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white" placeholder="github.com/..." />
                    </div>
                  </div>
                </div>

                {/* Summary */}
                <div className="space-y-4">
                  <h3 className="text-[10px] font-black text-purple-500 uppercase tracking-[0.2em] border-b border-white/10 pb-2">Professional Summary</h3>
                  <textarea value={resumeData.summary} onChange={e => updateField('summary', e.target.value)} className="w-full h-32 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white resize-none focus:ring-1 focus:ring-purple-500 outline-none" placeholder="Summary..." />
                </div>

                {/* Experience Section */}
                <div className="space-y-4">
                  <div className="flex justify-between items-center border-b border-white/10 pb-2">
                    <h3 className="text-[10px] font-black text-pink-500 uppercase tracking-[0.2em]">Work Experience</h3>
                    <button onClick={() => addItem('experience')} className="text-[10px] bg-pink-500/10 text-pink-500 px-2 py-1 rounded-lg hover:bg-pink-500/20 transition-all flex items-center gap-1">
                      <Plus className="w-3 h-3" /> Add
                    </button>
                  </div>
                  <div className="space-y-4">
                    {(resumeData.experience || []).map((exp, i) => (
                      <div key={i} className="p-4 bg-white/5 border border-white/10 rounded-2xl relative group">
                        <button onClick={() => removeItem('experience', i)} className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <Trash2 className="w-3 h-3" />
                        </button>
                        <div className="space-y-3">
                          <input type="text" value={exp.title} onChange={e => updateArrayField('experience', i, 'title', e.target.value)} className="w-full bg-transparent border-b border-white/5 text-sm text-white font-bold pb-1 outline-none focus:border-pink-500" placeholder="Job Title" />
                          <input type="text" value={exp.company} onChange={e => updateArrayField('experience', i, 'company', e.target.value)} className="w-full bg-transparent border-b border-white/5 text-xs text-pink-400 outline-none focus:border-pink-500" placeholder="Company" />
                          <input type="text" value={exp.dates} onChange={e => updateArrayField('experience', i, 'dates', e.target.value)} className="w-full bg-transparent border-b border-white/5 text-xs text-gray-500 outline-none focus:border-pink-500" placeholder="Dates" />
                          <textarea value={exp.description} onChange={e => updateArrayField('experience', i, 'description', e.target.value)} className="w-full bg-transparent text-xs text-gray-400 h-20 resize-none outline-none focus:ring-1 focus:ring-pink-500/20 rounded p-1" placeholder="Description..." />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Education Section */}
                <div className="space-y-4">
                  <div className="flex justify-between items-center border-b border-white/10 pb-2">
                    <h3 className="text-[10px] font-black text-cyan-500 uppercase tracking-[0.2em]">Education</h3>
                    <button onClick={() => addItem('education')} className="text-[10px] bg-cyan-500/10 text-cyan-500 px-2 py-1 rounded-lg hover:bg-cyan-500/20 transition-all flex items-center gap-1">
                      <Plus className="w-3 h-3" /> Add
                    </button>
                  </div>
                  <div className="space-y-4">
                    {(resumeData.education || []).map((edu, i) => (
                      <div key={i} className="p-4 bg-white/5 border border-white/10 rounded-2xl relative group">
                        <button onClick={() => removeItem('education', i)} className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <Trash2 className="w-3 h-3" />
                        </button>
                        <div className="space-y-2">
                          <input type="text" value={edu.institution} onChange={e => updateArrayField('education', i, 'institution', e.target.value)} className="w-full bg-transparent border-b border-white/5 text-sm text-white font-bold outline-none" placeholder="University" />
                          <input type="text" value={edu.degree} onChange={e => updateArrayField('education', i, 'degree', e.target.value)} className="w-full bg-transparent border-b border-white/5 text-xs text-cyan-400 outline-none" placeholder="Degree" />
                          <input type="text" value={edu.year} onChange={e => updateArrayField('education', i, 'year', e.target.value)} className="w-full bg-transparent border-b border-white/5 text-xs text-gray-500 outline-none" placeholder="Year" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Skills Section */}
                <div className="space-y-4">
                  <h3 className="text-[10px] font-black text-purple-500 uppercase tracking-[0.2em] border-b border-white/10 pb-2">Skills</h3>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={newSkill}
                      onChange={e => setNewSkill(e.target.value)}
                      onKeyDown={e => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          if (newSkill.trim()) {
                            setResumeData(prev => ({
                              ...prev,
                              skills: [...(prev.skills || []), newSkill.trim()]
                            }));
                            setNewSkill('');
                          }
                        }
                      }}
                      className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white placeholder-gray-500 outline-none focus:ring-1 focus:ring-purple-500"
                      placeholder="Add a skill (press Enter)..."
                    />
                    <button
                      onClick={() => {
                        if (newSkill.trim()) {
                          setResumeData(prev => ({
                            ...prev,
                            skills: [...(prev.skills || []), newSkill.trim()]
                          }));
                          setNewSkill('');
                        }
                      }}
                      className="bg-purple-500/10 text-purple-500 border border-purple-500/20 px-3 py-2 rounded-xl text-xs font-black uppercase tracking-wider hover:bg-purple-500/20 transition-all"
                    >
                      Add
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {(resumeData.skills || []).map((skill, index) => (
                      <span
                        key={index}
                        className="bg-white/5 border border-white/10 rounded-full px-3 py-1 text-xs text-white flex items-center gap-1.5 group hover:border-red-500/30 hover:bg-red-500/5 transition-all"
                      >
                        {skill}
                        <button
                          onClick={() => {
                            setResumeData(prev => ({
                              ...prev,
                              skills: prev.skills.filter((_, i) => i !== index)
                            }));
                          }}
                          className="text-gray-500 group-hover:text-red-400 transition-colors"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="p-4 border-t border-white/10 bg-black/40 space-y-4 no-print">

            <div className="flex gap-2">
              <button
                onClick={() => window.print()}
                className="flex-1 flex items-center justify-center space-x-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-black uppercase tracking-widest py-3 rounded-xl hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all text-xs"
              >
                <Printer className="w-4 h-4" />
                <span>Print PDF</span>
              </button>
              <button
                onClick={handleSave}
                disabled={saveStatus === 'saving'}
                className="px-4 flex items-center justify-center bg-white/10 text-white rounded-xl hover:bg-white/20 transition-all border border-white/10"
                title="Save to Cloud"
              >
                <Save className={`w-4 h-4 ${saveStatus === 'saving' ? 'animate-spin' : ''}`} />
              </button>
            </div>
          </div>
        </div>

        {/* Preview Area */}
        <div className="flex-1 bg-gray-100 overflow-y-auto p-4 md:p-8 printable-area-wrapper relative">
          {isEditingInline && (
            <div className="absolute top-4 left-1/2 -translate-x-1/2 z-10 pointer-events-none no-print">
              <div className="bg-white/90 backdrop-blur-md px-4 py-2 rounded-full shadow-lg border border-cyan-100 flex items-center gap-2 animate-bounce">
                <Edit3 className="w-4 h-4 text-cyan-600" />
                <span className="text-xs font-bold text-gray-800 uppercase tracking-widest">Click to edit directly</span>
              </div>
            </div>
          )}
          <div className="printable-area mx-auto w-fit">
            <ResumePreview data={resumeData} template={selectedTemplate} />
          </div>
        </div>

        <style dangerouslySetInnerHTML={{
          __html: `
        @media print {
          @page {
            size: A4;
            margin: 0 !important;
          }
          
          /* Hide all UI components */
          .no-print, header, nav, footer, .sidebar, .navbar, button, .glass-strong > :not(.flex-1) {
            display: none !important;
            height: 0 !important;
            width: 0 !important;
            margin: 0 !important;
            padding: 0 !important;
          }

          /* Reset layouts for print */
          html, body, #root, .glass-strong, .flex-1 {
            background: white !important;
            margin: 0 !important;
            padding: 0 !important;
            height: auto !important;
            min-height: 0 !important;
            overflow: visible !important;
            box-shadow: none !important;
            border: none !important;
          }

          .printable-area-wrapper {
            display: block !important;
            position: relative !important;
            width: 100% !important;
            margin: 0 !important;
            padding: 0 !important;
            background: white !important;
          }

          .printable-area {
            width: 210mm !important;
            margin: 0 !important;
            padding: 0 !important;
            transform: none !important;
            display: block !important;
          }

          .resume-document {
            width: 210mm !important;
            min-height: 297mm !important;
            max-width: none !important;
            margin: 0 !important;
            box-shadow: none !important;
            border: none !important;
            border-radius: 0 !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
            position: relative !important;
          }

          /* Force exact colors and backgrounds */
          *, *::before, *::after {
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
            color-adjust: exact !important;
            box-sizing: border-box !important;
          }

          section, .group, li {
            break-inside: avoid !important;
          }

          /* Hide editing markers */
          [contenteditable]:focus {
            background-color: transparent !important;
          }
        }

        @media screen and (max-width: 768px) {
          .printable-area { 
            transform: scale(0.35); 
            transform-origin: top center; 
            width: 210mm !important; 
            position: relative !important;
            left: 50%;
            margin-left: -105mm !important; 
            margin-bottom: -180mm !important; 
          }
          .printable-area-wrapper {
            overflow-x: hidden;
            display: flex;
            justify-content: center;
            padding: 10px 0 !important;
          }
        }
        [contenteditable] {
          outline: none;
          text-decoration-skip-ink: none;
        }
        [contenteditable]:focus {
          background-color: rgba(6, 182, 212, 0.05);
        }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}} />
      </div>

      {/* Removed separate print-only div to ensure identical state between preview and print */}
    </>
  );
});

export default ResumeBuilder;

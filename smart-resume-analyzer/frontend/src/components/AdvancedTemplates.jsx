import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Mail, Phone, MapPin, User, Briefcase, GraduationCap, Github, Linkedin, Globe, Code, Award, BookOpen, CheckCircle2, ChevronRight, Circle, Info, X, Check } from 'lucide-react';
import { spellChecker } from '../utils/spellChecker';

/**
 * Advanced Dynamic Template System
 * Generates 100+ variations based on Canva-inspired design patterns
 */

// --- Advanced Spellcheck Components ---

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

// Helper to render editable fields with real-time spellcheck
const renderEditableField = (field, value, updateField, updateArrayField, isEditingInline) => {
  const [isFocused, setIsFocused] = useState(false);
  const [matches, setMatches] = useState([]);
  const [activeMatch, setActiveMatch] = useState(null);
  const checkTimeout = useRef(null);
  const containerRef = useRef(null);

  const performCheck = useCallback(async (text) => {
    const results = await spellChecker.check(text);
    setMatches(results);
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
    }, 1000); // 1s debounce for API performance
  };

  const isMultiline = field === 'summary' || field.includes('description');

  const renderWithHighlights = () => {
    if (!value || matches.length === 0) return value;

    let result = [];
    let lastOffset = 0;

    // Sort matches by offset
    const sortedMatches = [...matches].sort((a, b) => a.offset - b.offset);

    sortedMatches.forEach((match, i) => {
      // Add plain text before match
      result.push(value.substring(lastOffset, match.offset));

      // Add highlighted word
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

    // Add remaining text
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
    <div ref={containerRef} className="relative inline-block w-full">
      <style dangerouslySetInnerHTML={{
        __html: `
        .spell-error {
          text-decoration: none !important;
          border-bottom: 2px wavy #ff4b4b !important;
          background: rgba(255, 75, 75, 0.05);
          transition: background 0.2s;
        }
        .spell-error:hover {
          background: rgba(255, 75, 75, 0.15);
        }
        @media print {
          .spell-error {
            border-bottom: none !important;
            background: transparent !important;
            text-decoration: none !important;
          }
        }
      `}} />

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
        className={`outline-none transition-all ${isEditingInline ? 'hover:bg-black/5 rounded cursor-text px-1' : ''} ${isMultiline ? 'whitespace-pre-wrap block w-full' : 'inline-block'}`}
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

// --- Specialized Layout Components ---

const LayoutClassicBlock = ({ data, config, render }) => {
  const { colors, fonts } = config;
  return (
    <div className="p-12 space-y-6" style={{ fontFamily: fonts.body, width: '210mm', minHeight: '297mm', backgroundColor: colors.bg || '#fff', WebkitPrintColorAdjust: 'exact' }}>
      <div className="flex justify-between items-start border-b-2 pb-6" style={{ borderColor: colors.primary, display: 'flex', justifyContent: 'space-between' }}>
        <div>
          <h1 className="text-4xl font-bold uppercase tracking-tight" style={{ color: colors.primary, fontFamily: fonts.heading, margin: 0 }}>
            {render('name', data.name)}
          </h1>
          <p className="text-lg font-medium opacity-80 mt-1">{render('title', data.title)}</p>
        </div>
        <div className="text-right text-sm space-y-1 opacity-70">
          <p>{render('address', data.address)}</p>
          <p>{render('phone', data.phone)}</p>
          <p>{render('email', data.email)}</p>
        </div>
      </div>

      <section>
        <h2 className="text-sm font-bold uppercase p-2 mb-4" style={{ backgroundColor: colors.primary, color: '#fff' }}>
          Professional Summary:
        </h2>
        <div className="text-sm leading-relaxed px-2">
          {render('summary', data.summary)}
        </div>
      </section>

      <section>
        <h2 className="text-sm font-bold uppercase p-2 mb-4" style={{ backgroundColor: colors.primary, color: '#fff' }}>
          Areas of Expertise:
        </h2>
        <div className="grid grid-cols-2 gap-y-2 px-2">
          {(data.skills || []).map((skill, i) => (
            <div key={i} className="flex items-center gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4" style={{ color: colors.primary }} />
              <span>{skill}</span>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-sm font-bold uppercase p-2 mb-4" style={{ backgroundColor: colors.primary, color: '#fff' }}>
          Professional Experience:
        </h2>
        <div className="space-y-6 px-2">
          {(data.experience || []).map((exp, i) => (
            <div key={i}>
              <h3 className="font-bold text-base">{render(`experience.${i}.company`, exp.company)}</h3>
              <p className="text-sm font-medium mb-2">{render(`experience.${i}.title`, exp.title)} | <span className="opacity-60 italic">{render(`experience.${i}.dates`, exp.dates)}</span></p>
              <div className="text-sm opacity-80 pl-4 border-l-2" style={{ borderColor: `${colors.primary}30` }}>
                {render(`experience.${i}.description`, exp.description)}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-sm font-bold uppercase p-2 mb-4" style={{ backgroundColor: colors.primary, color: '#fff' }}>
          Education:
        </h2>
        <div className="space-y-4 px-2">
          {(data.education || []).map((edu, i) => (
            <div key={i} className="text-sm">
              <p className="font-bold">{render(`education.${i}.degree`, edu.degree)}</p>
              <p className="opacity-80">{render(`education.${i}.institution`, edu.institution)} | {render(`education.${i}.year`, edu.year)}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

const LayoutModernMinimal = ({ data, config, render }) => {
  const { colors, fonts } = config;
  return (
    <div className="p-16" style={{ fontFamily: fonts.body, width: '210mm', minHeight: '297mm', backgroundColor: colors.bg || '#fff', WebkitPrintColorAdjust: 'exact' }}>
      <header className="text-center mb-12">
        <h1 className="text-5xl font-light tracking-[0.2em] uppercase mb-4" style={{ color: colors.primary, fontFamily: fonts.heading, margin: '0 auto' }}>
          {render('name', data.name)}
        </h1>
        <div className="flex justify-center gap-6 text-xs uppercase tracking-widest opacity-60">
          <span>{render('email', data.email)}</span>
          <span>•</span>
          <span>{render('phone', data.phone)}</span>
          <span>•</span>
          <span>{render('address', data.address)}</span>
        </div>
      </header>

      <div className="space-y-12">
        <section className="flex gap-12">
          <h2 className="w-32 text-xs font-bold uppercase tracking-widest pt-1" style={{ color: colors.accent }}>Profile</h2>
          <p className="flex-1 text-sm leading-loose opacity-80">{render('summary', data.summary)}</p>
        </section>

        <section className="flex gap-12">
          <h2 className="w-32 text-xs font-bold uppercase tracking-widest pt-1" style={{ color: colors.accent }}>Experience</h2>
          <div className="flex-1 space-y-10">
            {(data.experience || []).map((exp, i) => (
              <div key={i}>
                <div className="flex justify-between items-baseline mb-2">
                  <h3 className="font-bold text-lg">{render(`experience.${i}.title`, exp.title)}</h3>
                  <span className="text-xs opacity-40">{render(`experience.${i}.dates`, exp.dates)}</span>
                </div>
                <p className="text-sm font-medium uppercase tracking-wider mb-3 opacity-60">{render(`experience.${i}.company`, exp.company)}</p>
                <div className="text-sm leading-relaxed opacity-70">{render(`experience.${i}.description`, exp.description)}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="flex gap-12">
          <h2 className="w-32 text-xs font-bold uppercase tracking-widest pt-1" style={{ color: colors.accent }}>Skills</h2>
          <div className="flex-1 flex flex-wrap gap-4">
            {(data.skills || []).map((skill, i) => (
              <span key={i} className="text-xs font-medium border-b border-black/10 pb-1">{skill}</span>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

const LayoutCreativeSplit = ({ data, config, render }) => {
  const { colors, fonts } = config;
  return (
    <div className="flex" style={{ fontFamily: fonts.body, display: 'flex', flexDirection: 'row', minHeight: '297mm', width: '210mm', backgroundColor: colors.bg || '#fff', WebkitPrintColorAdjust: 'exact' }}>
      <div className="w-1/3 p-12 text-white" style={{ backgroundColor: colors.primary, width: '33.333%', flexShrink: 0 }}>
        <div className="mb-12">
          {data.photo && (
            <div className="aspect-square rounded-2xl overflow-hidden mb-8 border-4 border-white/20 shadow-lg">
              <img src={data.photo} alt="Profile" className="w-full h-full object-cover" />
            </div>
          )}
          <h1 className="text-3xl font-black leading-tight mb-2" style={{ fontFamily: fonts.heading, color: '#fff', margin: 0 }}>
            {render('name', data.name)}
          </h1>
          <p className="text-sm font-bold opacity-60 uppercase tracking-widest">{render('title', data.title)}</p>
        </div>

        <section className="mb-10">
          <h2 className="text-xs font-black uppercase tracking-widest mb-6 opacity-40">Contact</h2>
          <div className="space-y-4 text-xs">
            <div className="flex items-center gap-3"><Mail className="w-4 h-4 opacity-50" /> {render('email', data.email)}</div>
            <div className="flex items-center gap-3"><Phone className="w-4 h-4 opacity-50" /> {render('phone', data.phone)}</div>
            <div className="flex items-center gap-3"><MapPin className="w-4 h-4 opacity-50" /> {render('address', data.address)}</div>
          </div>
        </section>

        <section>
          <h2 className="text-xs font-black uppercase tracking-widest mb-6 opacity-40">Expertise</h2>
          <div className="space-y-3">
            {(data.skills || []).map((skill, i) => (
              <div key={i} className="flex flex-col gap-1">
                <span className="text-xs font-bold">{skill}</span>
                <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-white/60 w-4/5"></div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="flex-1 p-12 bg-white" style={{ width: '66.666%', flexGrow: 1, backgroundColor: colors.bg || '#fff' }}>
        <section className="mb-12">
          <h2 className="text-lg font-black uppercase tracking-tighter mb-4" style={{ color: colors.primary }}>About Me</h2>
          <p className="text-sm leading-relaxed text-slate-600 italic">{render('summary', data.summary)}</p>
        </section>

        <section className="mb-12">
          <h2 className="text-lg font-black uppercase tracking-tighter mb-8 flex items-center gap-4" style={{ color: colors.primary }}>
            Work Experience <div className="flex-1 h-px bg-slate-100"></div>
          </h2>
          <div className="space-y-10">
            {(data.experience || []).map((exp, i) => (
              <div key={i} className="relative pl-6 border-l-2 border-slate-100">
                <div className="absolute w-3 h-3 rounded-full bg-slate-200 -left-[7px] top-1.5"></div>
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="font-bold text-base text-slate-800">{render(`experience.${i}.title`, exp.title)}</h3>
                  <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider">{render(`experience.${i}.dates`, exp.dates)}</span>
                </div>
                <p className="text-xs font-bold mb-3" style={{ color: colors.accent }}>{render(`experience.${i}.company`, exp.company)}</p>
                <div className="text-sm text-slate-600 leading-relaxed">{render(`experience.${i}.description`, exp.description)}</div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-lg font-black uppercase tracking-tighter mb-6 flex items-center gap-4" style={{ color: colors.primary }}>
            Education <div className="flex-1 h-px bg-slate-100"></div>
          </h2>
          <div className="grid grid-cols-2 gap-6">
            {(data.education || []).map((edu, i) => (
              <div key={i} className="bg-slate-50 p-4 rounded-xl">
                <p className="font-bold text-xs text-slate-800">{render(`education.${i}.degree`, edu.degree)}</p>
                <p className="text-[10px] text-slate-500 mt-1">{render(`education.${i}.institution`, edu.institution)}</p>
                <p className="text-[10px] font-black mt-2" style={{ color: colors.accent }}>{render(`education.${i}.year`, edu.year)}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

const LayoutGridBox = ({ data, config, render }) => {
  const { colors, fonts } = config;
  return (
    <div className="p-12 bg-slate-50" style={{ fontFamily: fonts.body, width: '210mm', minHeight: '297mm', WebkitPrintColorAdjust: 'exact' }}>
      <div className="bg-white p-10 rounded-3xl shadow-sm mb-6 border border-slate-100">
        <h1 className="text-5xl font-black tracking-tight mb-2" style={{ color: colors.primary, fontFamily: fonts.heading, margin: 0 }}>
          {render('name', data.name)}
        </h1>
        <p className="text-xl font-bold opacity-60 uppercase tracking-widest">{render('title', data.title)}</p>
        <div className="mt-8 pt-8 border-t border-slate-100 flex flex-wrap gap-8 text-xs font-bold text-slate-400">
          <span className="flex items-center gap-2"><Mail className="w-4 h-4" /> {render('email', data.email)}</span>
          <span className="flex items-center gap-2"><Phone className="w-4 h-4" /> {render('phone', data.phone)}</span>
          <span className="flex items-center gap-2"><MapPin className="w-4 h-4" /> {render('address', data.address)}</span>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-8 space-y-6">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
            <h2 className="text-xs font-black uppercase tracking-[0.2em] mb-6 flex items-center gap-2" style={{ color: colors.primary }}>
              <User className="w-4 h-4" /> Professional Summary
            </h2>
            <p className="text-sm leading-relaxed text-slate-600">{render('summary', data.summary)}</p>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
            <h2 className="text-xs font-black uppercase tracking-[0.2em] mb-8 flex items-center gap-2" style={{ color: colors.primary }}>
              <Briefcase className="w-4 h-4" /> Experience
            </h2>
            <div className="space-y-12">
              {(data.experience || []).map((exp, i) => (
                <div key={i} className="group">
                  <div className="flex justify-between items-center mb-3">
                    <h3 className="font-bold text-lg text-slate-800 group-hover:text-blue-600 transition-colors">{render(`experience.${i}.title`, exp.title)}</h3>
                    <span className="px-3 py-1 bg-slate-100 rounded-full text-[10px] font-black uppercase tracking-wider text-slate-500">{render(`experience.${i}.dates`, exp.dates)}</span>
                  </div>
                  <p className="text-sm font-bold mb-4" style={{ color: colors.accent }}>{render(`experience.${i}.company`, exp.company)}</p>
                  <div className="text-sm text-slate-500 leading-relaxed">{render(`experience.${i}.description`, exp.description)}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="col-span-4 space-y-6">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
            <h2 className="text-xs font-black uppercase tracking-[0.2em] mb-6 flex items-center gap-2" style={{ color: colors.primary }}>
              <Code className="w-4 h-4" /> Expertise
            </h2>
            <div className="flex flex-wrap gap-2">
              {(data.skills || []).map((skill, i) => (
                <span key={i} className="px-3 py-2 bg-slate-50 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-100 transition-colors cursor-default">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
            <h2 className="text-xs font-black uppercase tracking-[0.2em] mb-6 flex items-center gap-2" style={{ color: colors.primary }}>
              <GraduationCap className="w-4 h-4" /> Education
            </h2>
            <div className="space-y-6">
              {(data.education || []).map((edu, i) => (
                <div key={i}>
                  <p className="font-bold text-sm text-slate-800">{render(`education.${i}.degree`, edu.degree)}</p>
                  <p className="text-[11px] text-slate-500 mt-1">{render(`education.${i}.institution`, edu.institution)}</p>
                  <p className="text-[10px] font-black mt-2" style={{ color: colors.accent }}>{render(`education.${i}.year`, edu.year)}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const DynamicTemplate = ({ data, config, isEditingInline, updateField, updateArrayField, typos = [] }) => {
  const { colors, fonts, layout } = config;

  const render = (field, value) => renderEditableField(field, value, updateField, updateArrayField, isEditingInline, typos);

  const containerStyle = {
    backgroundColor: colors.bg || '#ffffff',
    color: colors.textMain || '#1a1a1a',
    minHeight: '297mm',
    width: '210mm',
    position: 'relative',
    overflow: 'hidden',
    WebkitPrintColorAdjust: 'exact'
  };

  return (
    <div style={containerStyle} className="resume-document mx-auto">
      {layout.type === 'classic-block' && <LayoutClassicBlock data={data} config={config} render={render} />}
      {layout.type === 'modern-minimal' && <LayoutModernMinimal data={data} config={config} render={render} />}
      {layout.type === 'creative-split' && <LayoutCreativeSplit data={data} config={config} render={render} />}
      {layout.type === 'grid-box' && <LayoutGridBox data={data} config={config} render={render} />}
      {/* Fallback to original layouts if type doesn't match new ones */}
      {!['classic-block', 'modern-minimal', 'creative-split', 'grid-box'].includes(layout.type) && (
        <div className="p-12">
          <h1 className="text-4xl font-bold mb-4" style={{ color: colors.primary }}>{render('name', data.name)}</h1>
          <p className="text-xl mb-8" style={{ color: colors.accent }}>{render('title', data.title)}</p>
          {/* Add basic sections for fallback */}
          <section className="mb-8">
            <h2 className="text-sm font-bold uppercase border-b-2 pb-1 mb-4" style={{ borderColor: colors.primary }}>Experience</h2>
            {(data.experience || []).map((exp, i) => (
              <div key={i} className="mb-4">
                <p className="font-bold">{exp.title} @ {exp.company}</p>
                <p className="text-sm opacity-70">{exp.description}</p>
              </div>
            ))}
          </section>
        </div>
      )}
    </div>
  );
};

// Template variation generator
const generateTemplates = () => {
  const layoutTypes = ['classic-block', 'modern-minimal', 'creative-split', 'grid-box'];
  const fontPairings = [
    { heading: 'Montserrat', body: 'Inter' },
    { heading: 'Playfair Display', body: 'Lora' },
    { heading: 'Roboto', body: 'Roboto' },
    { heading: 'Poppins', body: 'Open Sans' },
    { heading: 'Space Grotesk', body: 'Space Mono' }
  ];
  const colorPalettes = [
    { primary: '#003366', accent: '#0ea5e9', bg: '#ffffff' }, // Image Reference Blue
    { primary: '#0f172a', accent: '#3b82f6', bg: '#ffffff' }, // Slate
    { primary: '#4c1d95', accent: '#a855f7', bg: '#ffffff' }, // Purple
    { primary: '#064e3b', accent: '#10b981', bg: '#ffffff' }, // Emerald
    { primary: '#7c2d12', accent: '#f97316', bg: '#ffffff' }, // Earth
    { primary: '#be123c', accent: '#fb7185', bg: '#ffffff' }, // Rose
    { primary: '#1e3a8a', accent: '#fbbf24', bg: '#ffffff' }, // Navy/Gold
    { primary: '#111827', accent: '#4ade80', bg: '#ffffff' }, // Cyber
    { primary: '#134e4a', accent: '#2dd4bf', bg: '#ffffff' }, // Teal
    { primary: '#451a03', accent: '#d97706', bg: '#ffffff' }  // Coffee
  ];

  const layoutNames = {
    'classic-block': ['Executive', 'Corporate', 'Professional', 'Elite', 'Classic'],
    'modern-minimal': ['Zen', 'Minimal', 'Clean', 'Essential', 'Sleek'],
    'creative-split': ['Dynamic', 'Bold', 'Creative', 'Impact', 'Modern'],
    'grid-box': ['Modular', 'Dashboard', 'Structured', 'Smart', 'Tech']
  };

  const colorNames = ['Slate', 'Amethyst', 'Emerald', 'Earth', 'Rose', 'Navy Gold', 'Cyber', 'Teal', 'Coffee'];

  const templates = [];
  let id = 1;

  for (let l = 0; l < layoutTypes.length; l++) {
    for (let f = 0; f < fontPairings.length; f++) {
      for (let c = 0; c < colorPalettes.length; c++) {
        if (templates.length >= 100) break;

        const layoutType = layoutTypes[l];
        const fonts = fontPairings[f];
        const colors = colorPalettes[c];

        const adj = layoutNames[layoutType][f % layoutNames[layoutType].length];
        const colorName = colorNames[c % colorNames.length];

        templates.push({
          id: `adv_${id}`,
          name: `${adj} ${colorName} #${id}`,
          desc: `Premium ${layoutType.replace('-', ' ')} design with ${colorName} accents`,
          config: {
            layout: { type: layoutType },
            fonts,
            colors
          }
        });
        id++;
      }
    }
  }

  return templates;
};

export const ADVANCED_TEMPLATES = generateTemplates();

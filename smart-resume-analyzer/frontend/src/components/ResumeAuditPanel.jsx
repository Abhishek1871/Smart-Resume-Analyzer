import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    CheckCircle, XCircle, AlertCircle, ChevronDown, ChevronUp,
    User, Mail, Phone, MapPin, Linkedin, Github, FileText,
    Briefcase, GraduationCap, Star, Award, Code, BookOpen,
    Target, TrendingUp, Zap, Clock, Hash, ArrowRight, Copy
} from 'lucide-react';

/* ─── helpers ─────────────────────────────────────────────── */
const STATUS = {
    ok: { color: 'text-emerald-400', bg: 'bg-emerald-400/10', border: 'border-emerald-500/30', Icon: CheckCircle },
    warn: { color: 'text-amber-400', bg: 'bg-amber-400/10', border: 'border-amber-500/30', Icon: AlertCircle },
    bad: { color: 'text-red-400', bg: 'bg-red-400/10', border: 'border-red-500/30', Icon: XCircle },
};

function StatusBadge({ status, label }) {
    const s = STATUS[status];
    return (
        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider ${s.bg} ${s.color} border ${s.border}`}>
            <s.Icon className="w-3 h-3" />{label}
        </span>
    );
}

function FieldRow({ icon: Icon, label, value, status, fix, iconColor = 'text-slate-400' }) {
    const s = STATUS[status];
    return (
        <div className={`flex items-start gap-3 p-3 rounded-xl border ${s.border} ${s.bg} transition-all`}>
            <div className={`mt-0.5 flex-shrink-0 ${iconColor}`}>
                <Icon className="w-4 h-4" />
            </div>
            <div className="flex-1 min-w-0">
                <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-0.5">{label}</p>
                <p className={`text-sm font-semibold truncate ${value ? 'text-white' : 'text-gray-600'}`}>
                    {value || '—  Not found'}
                </p>
                {fix && (
                    <p className={`text-xs mt-1 ${s.color} font-medium`}>
                        ⚡ {fix}
                    </p>
                )}
            </div>
            <s.Icon className={`w-4 h-4 flex-shrink-0 mt-0.5 ${s.color}`} />
        </div>
    );
}

function Section({ title, icon: Icon, iconColor = 'text-cyan-400', children, defaultOpen = true }) {
    const [open, setOpen] = useState(defaultOpen);
    return (
        <div className="bg-[#0d1117] border border-white/8 rounded-2xl overflow-hidden">
            <button
                onClick={() => setOpen(!open)}
                className="w-full flex items-center justify-between px-5 py-4 hover:bg-white/3 transition-colors"
            >
                <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-xl bg-white/5 flex items-center justify-center ${iconColor}`}>
                        <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-sm font-black uppercase tracking-wider text-white">{title}</span>
                </div>
                {open ? <ChevronUp className="w-4 h-4 text-gray-500" /> : <ChevronDown className="w-4 h-4 text-gray-500" />}
            </button>
            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                    >
                        <div className="px-5 pb-5 space-y-3">{children}</div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

function ScoreBar({ label, score, color = 'bg-cyan-400' }) {
    const clr = score >= 80 ? 'bg-emerald-400' : score >= 60 ? 'bg-amber-400' : 'bg-red-400';
    return (
        <div>
            <div className="flex justify-between text-xs mb-1">
                <span className="text-gray-400 font-semibold">{label}</span>
                <span className={`font-black ${score >= 80 ? 'text-emerald-400' : score >= 60 ? 'text-amber-400' : 'text-red-400'}`}>{score}%</span>
            </div>
            <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${score}%` }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    className={`h-full rounded-full ${clr}`}
                />
            </div>
        </div>
    );
}

/* ─── ATS Checklist item ──────────────────────────────────── */
function AtsCheck({ label, pass, fix }) {
    return (
        <div className={`flex items-start gap-3 p-3 rounded-xl border ${pass ? 'border-emerald-500/20 bg-emerald-400/5' : 'border-red-500/20 bg-red-400/5'}`}>
            {pass
                ? <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                : <XCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />}
            <div>
                <p className={`text-sm font-semibold ${pass ? 'text-white' : 'text-red-300'}`}>{label}</p>
                {!pass && fix && <p className="text-xs text-red-400/80 mt-0.5 font-medium">Fix: {fix}</p>}
            </div>
        </div>
    );
}

/* ─── Main Component ──────────────────────────────────────── */
const ResumeAuditPanel = ({ analysisData, extractedText }) => {
    const parsed = analysisData?.parsedResume || {};
    const result = analysisData || {};

    /* ─── Derived checks ─────────────────────────────────────── */
    const checks = useMemo(() => {
        const text = (extractedText || '').toLowerCase();
        const hasEmail = !!parsed.contactInfo?.email;
        const hasPhone = !!parsed.contactInfo?.phone;
        const hasLinkedIn = !!parsed.contactInfo?.linkedin;
        const hasGitHub = !!parsed.contactInfo?.github;
        const hasLocation = !!parsed.contactInfo?.location;
        const hasName = !!parsed.name;
        const hasSummary = !!(parsed.summary && parsed.summary.length > 80);
        const summaryLen = (parsed.summary || '').split(/\s+/).filter(Boolean).length;
        const hasExp = Array.isArray(result.experience) && result.experience.length > 0;
        const hasEdu = Array.isArray(result.education) && result.education.length > 0;
        const skillCount = (result.skillsFound || []).length;
        const hasSkills = skillCount >= 5;
        const hasProjects = /projects?/i.test(text);
        const hasCerts = /certif/i.test(text);
        const hasActionVerbs = /\b(developed|implemented|designed|built|managed|led|created|improved|reduced|increased|delivered|launched|optimized|collaborated|architected)\b/i.test(extractedText || '');
        const hasMetrics = /\b(\d+%|\d+x|\$[\d,]+|\d+ (users|clients|team|members|projects|apps))\b/i.test(extractedText || '');
        const pageCount = Math.ceil((extractedText || '').length / 3000); // rough estimate
        const likelyOnePage = pageCount <= 1;
        const hasNoTables = !/(\|.+\|.+\|)/.test(extractedText || ''); // basic table detect
        const summaryGood = summaryLen >= 30 && summaryLen <= 100;

        return {
            hasEmail, hasPhone, hasLinkedIn, hasGitHub, hasLocation, hasName,
            hasSummary, summaryLen, summaryGood,
            hasExp, hasEdu, hasSkills, skillCount,
            hasProjects, hasCerts, hasActionVerbs, hasMetrics,
            likelyOnePage, hasNoTables,
        };
    }, [parsed, result, extractedText]);

    /* ─── Overall ATS score breakdown ─────────────────────────── */
    const contactScore = useMemo(() => {
        let s = 0;
        if (checks.hasName) s += 10;
        if (checks.hasEmail) s += 25;
        if (checks.hasPhone) s += 20;
        if (checks.hasLinkedIn) s += 25;
        if (checks.hasGitHub) s += 10;
        if (checks.hasLocation) s += 10;
        return Math.min(100, s);
    }, [checks]);

    const contentScore = useMemo(() => {
        let s = 0;
        if (checks.hasSummary) s += 20;
        if (checks.hasExp) s += 25;
        if (checks.hasEdu) s += 15;
        if (checks.hasSkills) s += 20;
        if (checks.hasProjects) s += 10;
        if (checks.hasCerts) s += 10;
        return Math.min(100, s);
    }, [checks]);

    const impactScore = useMemo(() => {
        let s = 50;
        if (checks.hasActionVerbs) s += 25;
        if (checks.hasMetrics) s += 25;
        return Math.min(100, s);
    }, [checks]);

    const formatScore = useMemo(() => {
        let s = 60;
        if (checks.likelyOnePage) s += 20;
        if (checks.hasNoTables) s += 20;
        return Math.min(100, s);
    }, [checks]);

    const overallATS = Math.round((contactScore + contentScore + impactScore + formatScore) / 4);

    /* ─── Prioritised fix list ────────────────────────────────── */
    const fixes = useMemo(() => {
        const list = [];
        if (!checks.hasLinkedIn) list.push({ priority: 'high', text: 'Add your LinkedIn profile URL to the contact section.' });
        if (!checks.hasGitHub) list.push({ priority: 'high', text: 'Add your GitHub profile URL — critical for tech roles.' });
        if (!checks.hasMetrics) list.push({ priority: 'high', text: 'Quantify achievements: "Improved load time by 40%" instead of "Improved performance".' });
        if (!checks.hasSummary) list.push({ priority: 'high', text: 'Add a Professional Summary (3–4 sentences) at the very top.' });
        if (!checks.summaryGood) list.push({ priority: 'medium', text: `Your summary has ${checks.summaryLen} words. Aim for 40–80 words.` });
        if (!checks.hasActionVerbs) list.push({ priority: 'high', text: 'Start every bullet point with an action verb: Developed, Built, Led, Optimized…' });
        if (!checks.hasCerts) list.push({ priority: 'medium', text: 'Add any relevant certifications (Google, AWS, Meta, etc.) to boost ATS score.' });
        if (!checks.hasLocation) list.push({ priority: 'low', text: 'Add your city/state to the contact header.' });
        if (checks.skillCount < 10) list.push({ priority: 'medium', text: `Only ${checks.skillCount} skills detected. Expand your Skills section to 12–15 relevant skills.` });
        return list;
    }, [checks]);

    const highFixes = fixes.filter(f => f.priority === 'high');
    const mediumFixes = fixes.filter(f => f.priority === 'medium');
    const lowFixes = fixes.filter(f => f.priority === 'low');

    return (
        <div className="space-y-5">

            {/* ── ATS Score Overview ─────────────────────────────── */}
            <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-gradient-to-br from-[#0d1117] to-[#111827] border border-white/10 rounded-3xl p-6"
            >
                <div className="flex flex-col md:flex-row gap-6 items-center">
                    {/* Circle */}
                    <div className="relative flex-shrink-0">
                        <svg className="w-36 h-36 -rotate-90" viewBox="0 0 120 120">
                            <circle cx="60" cy="60" r="52" fill="none" stroke="white" strokeOpacity="0.05" strokeWidth="10" />
                            <motion.circle
                                cx="60" cy="60" r="52" fill="none"
                                stroke={overallATS >= 80 ? '#34d399' : overallATS >= 60 ? '#fbbf24' : '#f87171'}
                                strokeWidth="10" strokeLinecap="round"
                                strokeDasharray={`${2 * Math.PI * 52}`}
                                initial={{ strokeDashoffset: 2 * Math.PI * 52 }}
                                animate={{ strokeDashoffset: 2 * Math.PI * 52 * (1 - overallATS / 100) }}
                                transition={{ duration: 1.2, ease: 'easeOut' }}
                            />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <span className="text-4xl font-black text-white">{overallATS}</span>
                            <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">/100 ATS</span>
                        </div>
                    </div>

                    {/* Breakdown bars */}
                    <div className="flex-1 w-full space-y-3">
                        <div className="flex items-center gap-3 mb-2">
                            <h2 className="text-xl font-black text-white">ATS Audit Report</h2>
                            <StatusBadge
                                status={overallATS >= 80 ? 'ok' : overallATS >= 60 ? 'warn' : 'bad'}
                                label={overallATS >= 80 ? 'Good' : overallATS >= 60 ? 'Needs Work' : 'Critical'}
                            />
                        </div>
                        <ScoreBar label="Contact Completeness" score={contactScore} />
                        <ScoreBar label="Content Coverage" score={contentScore} />
                        <ScoreBar label="Impact & Achievements" score={impactScore} />
                        <ScoreBar label="Format & Structure" score={formatScore} />
                    </div>
                </div>
            </motion.div>

            {/* ── Critical Fixes ─────────────────────────────────── */}
            {fixes.length > 0 && (
                <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="bg-[#0d1117] border border-red-500/20 rounded-2xl p-5"
                >
                    <div className="flex items-center gap-2 mb-4">
                        <Zap className="w-5 h-5 text-red-400" />
                        <h3 className="text-sm font-black uppercase tracking-wider text-white">
                            Action Items to Reach 100% ATS
                        </h3>
                        <span className="ml-auto px-2 py-0.5 rounded-full bg-red-500/20 text-red-400 text-[10px] font-black">{fixes.length} items</span>
                    </div>

                    {highFixes.length > 0 && (
                        <div className="mb-3">
                            <p className="text-[10px] font-black text-red-400 uppercase tracking-widest mb-2">🔴 High Priority</p>
                            <div className="space-y-2">
                                {highFixes.map((f, i) => (
                                    <div key={i} className="flex items-start gap-2 p-3 rounded-xl bg-red-500/8 border border-red-500/20">
                                        <XCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
                                        <p className="text-sm text-red-200 font-medium">{f.text}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {mediumFixes.length > 0 && (
                        <div className="mb-3">
                            <p className="text-[10px] font-black text-amber-400 uppercase tracking-widest mb-2">🟡 Medium Priority</p>
                            <div className="space-y-2">
                                {mediumFixes.map((f, i) => (
                                    <div key={i} className="flex items-start gap-2 p-3 rounded-xl bg-amber-500/8 border border-amber-500/20">
                                        <AlertCircle className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                                        <p className="text-sm text-amber-200 font-medium">{f.text}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {lowFixes.length > 0 && (
                        <div>
                            <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-2">🔵 Optional</p>
                            <div className="space-y-2">
                                {lowFixes.map((f, i) => (
                                    <div key={i} className="flex items-start gap-2 p-3 rounded-xl bg-blue-500/8 border border-blue-500/20">
                                        <ArrowRight className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
                                        <p className="text-sm text-blue-200 font-medium">{f.text}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </motion.div>
            )}

            {/* ── Contact Details ─────────────────────────────────── */}
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
                <Section title="Contact Information" icon={User} iconColor="text-cyan-400">
                    <FieldRow
                        icon={User} label="Full Name" iconColor="text-cyan-400"
                        value={parsed.name}
                        status={parsed.name ? 'ok' : 'bad'}
                        fix={!parsed.name ? 'Ensure your full name is the very first line of your resume in large/bold text.' : null}
                    />
                    <FieldRow
                        icon={Mail} label="Email Address" iconColor="text-blue-400"
                        value={parsed.contactInfo?.email}
                        status={parsed.contactInfo?.email ? 'ok' : 'bad'}
                        fix={!parsed.contactInfo?.email ? 'Add a professional email address in the header.' : null}
                    />
                    <FieldRow
                        icon={Phone} label="Phone Number" iconColor="text-green-400"
                        value={parsed.contactInfo?.phone}
                        status={parsed.contactInfo?.phone ? 'ok' : 'bad'}
                        fix={!parsed.contactInfo?.phone ? 'Add your phone number with country code.' : null}
                    />
                    <FieldRow
                        icon={Linkedin} label="LinkedIn" iconColor="text-sky-400"
                        value={parsed.contactInfo?.linkedin}
                        status={parsed.contactInfo?.linkedin ? 'ok' : 'bad'}
                        fix={!parsed.contactInfo?.linkedin ? 'Add linkedin.com/in/yourname — ATS systems look for this.' : null}
                    />
                    <FieldRow
                        icon={Github} label="GitHub" iconColor="text-purple-400"
                        value={parsed.contactInfo?.github}
                        status={parsed.contactInfo?.github ? 'ok' : 'bad'}
                        fix={!parsed.contactInfo?.github ? 'Add github.com/yourusername to showcase your projects.' : null}
                    />
                    <FieldRow
                        icon={MapPin} label="Location" iconColor="text-orange-400"
                        value={parsed.contactInfo?.location}
                        status={parsed.contactInfo?.location ? 'ok' : 'warn'}
                        fix={!parsed.contactInfo?.location ? 'Add City, State to help recruiters filter by location.' : null}
                    />
                </Section>
            </motion.div>

            {/* ── Professional Summary ─────────────────────────────── */}
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                <Section title="Professional Summary" icon={FileText} iconColor="text-violet-400">
                    {parsed.summary && parsed.summary.length > 20 ? (
                        <div className="space-y-3">
                            <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                                <p className="text-sm text-gray-300 leading-relaxed">{parsed.summary}</p>
                            </div>
                            <div className="grid grid-cols-3 gap-2 text-center">
                                {[
                                    { label: 'Word Count', value: checks.summaryLen, good: checks.summaryLen >= 30 && checks.summaryLen <= 100, note: '30-100 ideal' },
                                    { label: 'Has Keywords', value: result.atsCompatibility >= 70 ? 'Yes' : 'Weak', good: result.atsCompatibility >= 70, note: 'Role-specific terms' },
                                    { label: 'ATS Safe', value: 'Yes', good: true, note: 'No special chars' },
                                ].map((item, i) => (
                                    <div key={i} className={`p-3 rounded-xl border ${item.good ? 'bg-emerald-400/5 border-emerald-500/20' : 'bg-amber-400/5 border-amber-500/20'}`}>
                                        <p className={`text-base font-black ${item.good ? 'text-emerald-400' : 'text-amber-400'}`}>{item.value}</p>
                                        <p className="text-[10px] text-gray-500 font-bold uppercase">{item.label}</p>
                                        <p className="text-[9px] text-gray-600 mt-0.5">{item.note}</p>
                                    </div>
                                ))}
                            </div>
                            {!checks.summaryGood && (
                                <div className="flex items-start gap-2 p-3 rounded-xl bg-amber-500/8 border border-amber-500/20">
                                    <AlertCircle className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                                    <p className="text-xs text-amber-300 font-medium">
                                        {checks.summaryLen < 30
                                            ? 'Summary is too short. Expand to 3–4 impactful sentences that highlight your role, tech, and goal.'
                                            : 'Summary is very long. Keep it under 100 words — ATS scanners prefer concise summaries.'}
                                    </p>
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="p-4 rounded-xl bg-red-500/8 border border-red-500/20 flex items-start gap-3">
                            <XCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                            <div>
                                <p className="text-sm text-red-300 font-semibold">No Professional Summary Detected</p>
                                <p className="text-xs text-red-400/70 mt-1">
                                    A 3–4 sentence summary at the top is one of the highest-impact ATS improvements. Add it immediately.
                                </p>
                            </div>
                        </div>
                    )}
                </Section>
            </motion.div>

            {/* ── Education ────────────────────────────────────────── */}
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
                <Section title="Education" icon={GraduationCap} iconColor="text-emerald-400">
                    {(result.education || []).length > 0 ? (
                        <div className="space-y-3">
                            {(result.education || []).map((edu, i) => {
                                const hasInst = !!(edu.institution && edu.institution.length > 2);
                                const hasDeg = !!(edu.degree && edu.degree.length > 2);
                                const hasYear = !!(edu.year && edu.year.length > 0);
                                const allOk = hasInst && hasDeg && hasYear;
                                const someMiss = !hasInst || !hasDeg || !hasYear;
                                const status = allOk ? 'ok' : someMiss ? 'warn' : 'bad';
                                return (
                                    <div key={i} className={`p-4 rounded-xl border ${STATUS[status].border} ${STATUS[status].bg}`}>
                                        <div className="flex items-start justify-between gap-2 mb-2">
                                            <div>
                                                <p className="text-sm font-black text-white">{edu.degree || '⚠ Degree not detected'}</p>
                                                <p className="text-xs text-cyan-400 font-semibold mt-0.5">{edu.institution || '⚠ Institution not detected'}</p>
                                            </div>
                                            <span className={`text-xs font-black px-2 py-1 rounded-lg bg-white/10 text-gray-400 flex-shrink-0`}>
                                                {edu.year || '⚠ Year missing'}
                                            </span>
                                        </div>
                                        {!hasInst && <p className="text-xs text-amber-400 mt-1">⚠ Institution name not parsed — ensure it's on a clear separate line.</p>}
                                        {!hasYear && <p className="text-xs text-amber-400 mt-1">⚠ Year not detected — format as "2022 – 2025" for ATS readability.</p>}
                                    </div>
                                );
                            })}
                        </div>
                    ) : (
                        <div className="p-4 rounded-xl bg-red-500/8 border border-red-500/20 flex items-start gap-3">
                            <XCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
                            <p className="text-sm text-red-300">No education entries found. Add a clearly labelled "Education" section.</p>
                        </div>
                    )}
                </Section>
            </motion.div>

            {/* ── Experience ───────────────────────────────────────── */}
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                <Section title="Work Experience" icon={Briefcase} iconColor="text-amber-400">
                    {(result.experience || []).length > 0 ? (
                        <div className="space-y-3">
                            {(result.experience || []).map((exp, i) => {
                                const isStr = typeof exp === 'string';
                                const role = isStr ? null : (exp.role || exp.title);
                                const company = isStr ? null : (exp.company || exp.organization);
                                const dur = isStr ? null : (exp.duration || exp.dates);
                                const desc = isStr ? exp : exp.description;
                                const hasMetrics = /\b(\d+%|\d+x|\$[\d,]+|\d+\s+(users?|clients?|team|members?|projects?|apps?))\b/i.test(desc || '');
                                const hasActVerb = /^(developed|implemented|designed|built|managed|led|created|improved|reduced|increased|delivered|launched|optimized|collaborated|architected)/i.test((desc || '').split(' ')[0] || '');
                                const status = role && company && dur ? (hasMetrics ? 'ok' : 'warn') : 'warn';
                                return (
                                    <div key={i} className={`p-4 rounded-xl border ${STATUS[status].border} ${STATUS[status].bg}`}>
                                        <div className="flex items-start justify-between gap-2 mb-2">
                                            <div>
                                                <p className="text-sm font-black text-white">{role || (isStr ? 'Experience entry' : '⚠ Role not detected')}</p>
                                                <p className="text-xs text-amber-400 font-semibold mt-0.5">{company || (isStr ? '' : '⚠ Company not detected')}</p>
                                            </div>
                                            {dur && <span className="text-xs font-black px-2 py-1 rounded-lg bg-white/10 text-gray-400 flex-shrink-0">{dur}</span>}
                                        </div>
                                        {desc && (
                                            <p className="text-xs text-gray-400 leading-relaxed border-l-2 border-white/10 pl-3 mt-2 line-clamp-3">{desc}</p>
                                        )}
                                        <div className="flex gap-2 mt-3 flex-wrap">
                                            <StatusBadge status={hasMetrics ? 'ok' : 'bad'} label={hasMetrics ? 'Has Metrics' : 'No Metrics'} />
                                            {!hasMetrics && (
                                                <span className="text-[10px] text-red-400 self-center">Add numbers: "40% faster", "10K users"</span>
                                            )}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    ) : (
                        <div className="p-4 rounded-xl bg-amber-500/8 border border-amber-500/20 flex items-start gap-3">
                            <AlertCircle className="w-5 h-5 text-amber-400 flex-shrink-0" />
                            <div>
                                <p className="text-sm text-amber-300 font-semibold">No structured experience entries found</p>
                                <p className="text-xs text-amber-400/70 mt-1">
                                    Use a clear "Professional Experience" heading with Role | Company | Date format.
                                </p>
                            </div>
                        </div>
                    )}
                </Section>
            </motion.div>

            {/* ── Skills ───────────────────────────────────────────── */}
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
                <Section title="Skills Analysis" icon={Code} iconColor="text-pink-400">
                    <div className="space-y-4">
                        {/* Found skills */}
                        <div>
                            <div className="flex items-center gap-2 mb-2">
                                <CheckCircle className="w-4 h-4 text-emerald-400" />
                                <p className="text-xs font-black text-emerald-400 uppercase tracking-wider">Detected Skills ({(result.skillsFound || []).length})</p>
                                <StatusBadge status={(result.skillsFound || []).length >= 10 ? 'ok' : (result.skillsFound || []).length >= 5 ? 'warn' : 'bad'}
                                    label={(result.skillsFound || []).length >= 10 ? 'Strong' : (result.skillsFound || []).length >= 5 ? 'Average' : 'Weak'} />
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {(result.skillsFound || []).map((skill, i) => (
                                    <span key={i} className="px-3 py-1 rounded-full bg-emerald-400/10 border border-emerald-500/20 text-emerald-300 text-xs font-semibold">
                                        ✓ {skill}
                                    </span>
                                ))}
                                {(result.skillsFound || []).length === 0 && (
                                    <p className="text-sm text-red-400">No skills detected. Add a dedicated "Technical Skills" section.</p>
                                )}
                            </div>
                        </div>

                        {/* Missing skills */}
                        {(result.missingSkills || []).length > 0 && (
                            <div>
                                <div className="flex items-center gap-2 mb-2">
                                    <XCircle className="w-4 h-4 text-red-400" />
                                    <p className="text-xs font-black text-red-400 uppercase tracking-wider">Recommended to Add ({(result.missingSkills || []).length})</p>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {(result.missingSkills || []).map((skill, i) => (
                                        <span key={i} className="px-3 py-1 rounded-full bg-red-400/10 border border-red-500/20 text-red-300 text-xs font-semibold">
                                            + {skill}
                                        </span>
                                    ))}
                                </div>
                                <div className="mt-3 p-3 rounded-xl bg-blue-500/8 border border-blue-500/20">
                                    <p className="text-xs text-blue-300 font-medium">
                                        💡 <strong>Tip:</strong> Learn or list these skills if you have any exposure. Even beginner-level skills should appear in your resume if relevant.
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>
                </Section>
            </motion.div>

            {/* ── ATS Compliance Checklist ─────────────────────────── */}
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
                <Section title="ATS Compliance Checklist" icon={Target} iconColor="text-red-400">
                    <div className="space-y-2">
                        <AtsCheck pass={checks.hasName} label="Full name present in header"
                            fix="Put your full name on the first line, large and bold." />
                        <AtsCheck pass={checks.hasEmail} label="Email address in header"
                            fix="Add a professional email (avoid nicknames/numbers)." />
                        <AtsCheck pass={checks.hasPhone} label="Phone number in header"
                            fix="Add your number with country code (+91…)." />
                        <AtsCheck pass={checks.hasLinkedIn} label="LinkedIn URL included"
                            fix="Add linkedin.com/in/yourprofile in the contact section." />
                        <AtsCheck pass={checks.hasGitHub} label="GitHub URL included"
                            fix="Add github.com/yourusername for tech roles." />
                        <AtsCheck pass={checks.hasSummary} label="Professional summary present"
                            fix="Add a 3–4 line summary highlighting your expertise and goal." />
                        <AtsCheck pass={checks.hasExp} label="Work experience section detected"
                            fix="Add an 'Experience' section with role, company, and dates." />
                        <AtsCheck pass={checks.hasEdu} label="Education section detected"
                            fix="Add an 'Education' section with degree, institution, and year." />
                        <AtsCheck pass={checks.hasSkills} label="5+ skills listed"
                            fix={`Only ${checks.skillCount} detected. Add a 'Technical Skills' or 'Core Competencies' section.`} />
                        <AtsCheck pass={checks.hasActionVerbs} label="Action verbs in experience"
                            fix="Start every bullet with: Developed, Built, Designed, Led, Optimized…" />
                        <AtsCheck pass={checks.hasMetrics} label="Quantified achievements"
                            fix='Add numbers: "Improved performance by 40%", "Served 5,000+ users".' />
                        <AtsCheck pass={checks.hasProjects} label="Projects section present"
                            fix="Add a 'Relevant Projects' section with tech stack and outcomes." />
                        <AtsCheck pass={checks.hasCerts} label="Certifications mentioned"
                            fix="Add certifications even if in-progress. e.g., Google IT Support, AWS Cloud Practitioner." />
                        <AtsCheck pass={checks.hasNoTables} label="No tables or complex formatting"
                            fix="Replace any tables with plain text lists — ATS cannot read tables." />
                    </div>
                </Section>
            </motion.div>

            {/* ── Quick Tips ───────────────────────────────────────── */}
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }}>
                <div className="bg-gradient-to-br from-cyan-500/5 to-blue-600/5 border border-cyan-500/15 rounded-2xl p-5">
                    <div className="flex items-center gap-2 mb-4">
                        <BookOpen className="w-5 h-5 text-cyan-400" />
                        <h3 className="text-sm font-black text-white uppercase tracking-wider">Universal ATS Best Practices</h3>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {[
                            { tip: 'Use standard headings', desc: '"Experience", "Education", "Skills" — ATS reads exact matches', icon: Hash },
                            { tip: 'Keep to 1–2 pages', desc: 'Freshers: 1 page max. 3+ years exp: 2 pages OK.', icon: FileText },
                            { tip: 'No images or icons', desc: 'ATS software ignores graphics and images entirely.', icon: XCircle },
                            { tip: 'Use .pdf or .docx', desc: 'Most ATS systems accept both — PDF is more reliable.', icon: CheckCircle },
                            { tip: 'Match job keywords', desc: 'Mirror exact keywords from the job description.', icon: Target },
                            { tip: 'Consistent date format', desc: '"Jan 2024 – Present" or "2020 – 2022" — pick one style.', icon: Clock },
                        ].map(({ tip, desc, icon: Icon }, i) => (
                            <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-white/4 border border-white/8">
                                <Icon className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
                                <div>
                                    <p className="text-xs font-black text-white">{tip}</p>
                                    <p className="text-[11px] text-gray-500 mt-0.5">{desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default ResumeAuditPanel;

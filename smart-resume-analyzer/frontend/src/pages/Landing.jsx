import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Sparkles,
  FileText,
  Target,
  Briefcase,
  Zap,
  Shield,
  ArrowRight,
  CheckCircle2,
  BarChart3,
  Award,
  Users,
  Search,
  Brain,
  Rocket,
  Layout,
  PanelRight,
  Palette,
  Download,
  History,
  GitCompare,
  MessageSquare,
  Star,
  TrendingUp,
  Cpu,
  ClipboardList,
  BookOpen,
  ScanLine,
  Clock,
  Play,
  X,
  ChevronLeft,
  ChevronRight,
  Upload,
  Eye,
  Layers
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import ThreeScene from '../components/ThreeScene';
import CursorGlow from '../components/CursorGlow';

gsap.registerPlugin(ScrollTrigger);

const Landing = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const mainRef = useRef(null);
  const [showDemo, setShowDemo] = useState(false);
  const [demoStep, setDemoStep] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Reveal animations for sections
      gsap.utils.toArray('.reveal').forEach((elem) => {
        gsap.fromTo(elem, 
          { opacity: 0, y: 50 },
          { 
            opacity: 1, 
            y: 0, 
            duration: 1, 
            scrollTrigger: {
              trigger: elem,
              start: "top 85%",
              toggleActions: "play none none reverse"
            }
          }
        );
      });

      // Special animation for feature cards
      gsap.from('.feature-card', {
        scale: 0.8,
        opacity: 0,
        stagger: 0.2,
        duration: 0.8,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: '.features-grid',
          start: "top 75%",
        }
      });
    }, mainRef);

    return () => ctx.revert();
  }, []);

  const handleGetStarted = () => {
    navigate(user ? '/' : '/login');
  };

  const features = [
    {
      icon: Brain,
      title: 'AI Resume Analysis',
      description: 'Deep neural analysis of your professional narrative and skill alignment.',
      color: 'from-cyan-500 to-blue-500'
    },
    {
      icon: Target,
      title: 'ATS Optimization',
      description: 'Engineered to bypass complex Applicant Tracking Systems with 99% accuracy.',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Search,
      title: 'Smart Job Matching',
      description: 'Algorithmically matched opportunities based on your refined skill profile.',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: FileText,
      title: 'Cover Letter Gen',
      description: 'Persona-aligned cover letters that complement your optimized resume.',
      color: 'from-pink-500 to-orange-500'
    },
    {
      icon: BarChart3,
      title: 'Score Tracking',
      description: 'Visualize your professional growth with persistent resume health metrics.',
      color: 'from-yellow-400 to-orange-500'
    },
    {
      icon: Sparkles,
      title: 'Keyword Strategy',
      description: 'Strategic injection of high-impact industry keywords for searchability.',
      color: 'from-green-400 to-cyan-500'
    },
    {
      icon: Layout,
      title: 'Resume Builder',
      description: '11+ professional templates with real-time editing and one-click PDF export.',
      color: 'from-violet-500 to-indigo-500'
    }
  ];

  const testimonials = [
    {
      name: "Sarah Jenkins",
      role: "Software Engineer @ Google",
      text: "This AI improved my resume and I got interviews in 2 weeks! The ATS score feature is a game-changer.",
      image: "https://i.pravatar.cc/150?u=sarah"
    },
    {
      name: "Marcus Chen",
      role: "Product Manager @ Meta",
      text: "The smart job matching found roles I hadn't even considered. My landing rate increased by 40%.",
      image: "https://i.pravatar.cc/150?u=marcus"
    },
    {
      name: "Elena Rodriguez",
      role: "UX Designer @ Airbnb",
      text: "Best tool for freshers! It guided me through every step of making my portfolio resume stand out.",
      image: "https://i.pravatar.cc/150?u=elena"
    }
  ];

  return (
    <div ref={mainRef} className="relative min-h-screen bg-[#030712] text-white selection:bg-cyan-500/30">
      <CursorGlow />
      <ThreeScene />

      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 glass border-b border-white/5 px-6 py-4 flex items-center justify-between backdrop-blur-md">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-purple-600 flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tighter">SMART<span className="text-cyan-400">RESUME</span></span>
        </div>
        <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-gray-400">
          <a href="#features" className="hover:text-white transition-colors">Features</a>
          <a href="#templates" className="hover:text-white transition-colors">Templates</a>
          <a href="#demo" className="hover:text-white transition-colors">Analysis</a>
          <a href="#testimonials" className="hover:text-white transition-colors">Testimonials</a>
          <a href="#stats" className="hover:text-white transition-colors">Stats</a>
        </div>
        <button 
          onClick={handleGetStarted}
          className="px-5 py-2 rounded-full glass border border-white/10 text-sm font-semibold hover:bg-white/5 transition-all"
        >
          {user ? 'Dashboard' : 'Sign In'}
        </button>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-6xl md:text-8xl font-black mb-8 leading-[0.9] tracking-tighter">
                LAND YOUR <br />
                <span className="gradient-text">DREAM JOB</span> <br />
                WITH AI.
              </h1>
              <p className="text-xl md:text-2xl text-gray-400 mb-10 max-w-2xl leading-relaxed">
                Experience the next generation of resume optimization. 
                Neural-enhanced analysis, ATS-perfect formatting, and 
                smart career matching in one unified interface.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={handleGetStarted}
                  className="px-10 py-5 rounded-2xl bg-white text-black font-bold text-lg hover:scale-105 transition-transform flex items-center justify-center gap-2 shadow-[0_0_30px_rgba(255,255,255,0.2)]"
                >
                  Get Started Free <ArrowRight />
                </button>
                <button className="px-10 py-5 rounded-2xl glass border border-white/10 font-bold text-lg hover:bg-white/5 transition-colors flex items-center gap-2" onClick={() => { setDemoStep(0); setShowDemo(true); }}>
                  <Play className="w-5 h-5 text-cyan-400" /> Watch Demo
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section id="stats" className="py-24 relative z-10">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            {[
              { label: 'Resumes Analyzed', value: '10,000+', icon: FileText, color: 'text-cyan-400' },
              { label: 'Success Rate', value: '95%', icon: Target, color: 'text-purple-400' },
              { label: 'Companies Supported', value: '500+', icon: Briefcase, color: 'text-blue-400' }
            ].map((stat, i) => (
              <motion.div 
                key={i}
                className="reveal p-8 glass rounded-[2rem] border border-white/5 relative group"
                whileHover={{ y: -10 }}
              >
                <div className={`w-16 h-16 mx-auto rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <stat.icon className={`w-8 h-8 ${stat.color}`} />
                </div>
                <h3 className="text-5xl font-black mb-2 tracking-tighter">{stat.value}</h3>
                <p className="text-gray-500 font-bold uppercase tracking-widest text-xs">{stat.label}</p>
                <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-[2rem] pointer-events-none" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-32 relative z-10">
        <div className="container mx-auto px-6">
          <div className="mb-20 reveal text-center max-w-2xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-black mb-6 uppercase tracking-tight">Pure Intelligence.</h2>
            <p className="text-gray-400 text-lg">Our suite of tools is designed to give you an unfair advantage in the hiring market.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 features-grid">
            {features.map((f, i) => (
              <div key={i} className="feature-card tilt-effect glow-border glass p-10 rounded-[2.5rem] border border-white/5 hover:border-white/20 transition-all group relative overflow-hidden">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${f.color} flex items-center justify-center mb-8 shadow-lg shadow-black/20 group-hover:scale-110 transition-transform relative z-10`}>
                  <f.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4 relative z-10">{f.title}</h3>
                <p className="text-gray-500 leading-relaxed relative z-10">{f.description}</p>
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br opacity-5 group-hover:opacity-10 transition-opacity blur-2xl rounded-full translate-x-1/2 -translate-y-1/2" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* FULL FEATURES DEEP DIVE SECTION                              */}
      {/* ============================================================ */}
      <section className="py-32 relative z-10" id="all-features">
        <div className="container mx-auto px-6">

          {/* Section header */}
          <div className="text-center mb-20 reveal">
            <span className="px-4 py-2 rounded-full bg-cyan-500/10 text-cyan-400 text-xs font-bold uppercase tracking-widest mb-6 inline-block">Everything You Need</span>
            <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tighter">ONE PLATFORM. <br /><span className="gradient-text">ALL TOOLS.</span></h2>
            <p className="text-gray-400 text-xl max-w-2xl mx-auto leading-relaxed">From raw resume to hired — every tool you need to dominate the hiring process is built right in.</p>
          </div>

          {/* Hero Feature — AI Analysis */}
          <motion.div
            whileHover={{ scale: 1.01 }}
            className="reveal glass-strong rounded-[3rem] border border-white/10 p-10 md:p-16 mb-10 relative overflow-hidden group cursor-pointer"
            onClick={handleGetStarted}
          >
            <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-cyan-500/5 blur-[120px] rounded-full -translate-x-1/2 -translate-y-1/2 group-hover:bg-cyan-500/10 transition-colors" />
            <div className="flex flex-col lg:flex-row items-center gap-12 relative z-10">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
                    <Brain className="w-8 h-8 text-white" />
                  </div>
                  <span className="px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 text-xs font-black uppercase tracking-widest">Core Feature</span>
                </div>
                <h3 className="text-3xl md:text-5xl font-black mb-6 leading-tight">AI-Powered Resume<br /><span className="text-cyan-400">Deep Analysis</span></h3>
                <p className="text-gray-400 text-lg leading-relaxed mb-8">Upload your resume and get an instant AI analysis covering ATS compatibility, keyword density, semantic alignment, skill gap detection, and a personalized improvement roadmap — all in under 30 seconds.</p>
                <div className="flex flex-wrap gap-3 mb-8">
                  {['ATS Score', 'Keyword Extraction', 'Skill Mapping', 'Gap Detection', 'AI Suggestions', 'Industry Benchmarks'].map(tag => (
                    <span key={tag} className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-sm font-bold text-gray-300">{tag}</span>
                  ))}
                </div>
                <button onClick={handleGetStarted} className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-black text-lg hover:scale-105 transition-transform shadow-[0_10px_40px_-10px_rgba(6,182,212,0.5)]">
                  Analyze My Resume <ArrowRight className="w-5 h-5" />
                </button>
              </div>
              <div className="flex-1 w-full max-w-sm">
                <div className="glass rounded-3xl p-6 border border-white/10 space-y-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-black uppercase tracking-widest text-gray-500">ATS Score</span>
                    <span className="text-2xl font-black text-cyan-400">94%</span>
                  </div>
                  {[{ label: 'Keyword Match', val: 94, color: 'from-cyan-400 to-blue-500' }, { label: 'Format Score', val: 88, color: 'from-purple-400 to-pink-500' }, { label: 'Skill Alignment', val: 91, color: 'from-green-400 to-cyan-500' }, { label: 'Readability', val: 96, color: 'from-yellow-400 to-orange-500' }].map((item, i) => (
                    <div key={i}>
                      <div className="flex justify-between mb-1 text-xs font-bold">
                        <span className="text-gray-400">{item.label}</span>
                        <span className="text-white">{item.val}%</span>
                      </div>
                      <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                        <motion.div initial={{ width: 0 }} whileInView={{ width: `${item.val}%` }} transition={{ duration: 1, delay: i * 0.15 }} className={`h-full bg-gradient-to-r ${item.color} rounded-full`} />
                      </div>
                    </div>
                  ))}
                  <div className="pt-4 border-t border-white/10">
                    <div className="flex items-start gap-3 text-sm">
                      <Sparkles className="w-4 h-4 text-yellow-400 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-400">Add <strong className="text-white">'Machine Learning'</strong> and <strong className="text-white">'Data Pipeline'</strong> keywords to boost match to <span className="text-cyan-400">98%</span></span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Secondary Feature Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {[
              {
                icon: Layout, color: 'from-violet-500 to-indigo-600', glow: 'rgba(139,92,246,0.3)',
                title: 'Resume Builder', badge: '11+ Templates',
                desc: 'Build ATS-perfect resumes using professionally designed templates. Edit in real-time, see live preview, and export print-ready PDFs with preserved colors and layouts.',
                tags: ['Real-time Editing', 'PDF Export', '100+ Advanced Themes', 'A4 Perfect Print']
              },
              {
                icon: GitCompare, color: 'from-pink-500 to-rose-600', glow: 'rgba(236,72,153,0.3)',
                title: 'Resume Comparison', badge: 'Side-by-Side',
                desc: 'Compare two versions of your resume side-by-side. Instantly spot improvements, track changes, and ensure every revision is better than the last.',
                tags: ['Version Tracking', 'Diff Highlighting', 'Score Comparison', 'History Log']
              },
              {
                icon: MessageSquare, color: 'from-emerald-500 to-teal-600', glow: 'rgba(16,185,129,0.3)',
                title: 'Interview Prep', badge: 'AI-Powered',
                desc: 'Get role-specific interview questions generated from your resume. Practice answers with AI feedback and walk into every interview fully prepared.',
                tags: ['Role-Specific Questions', 'Answer Coaching', 'STAR Framework', 'Mock Interviews']
              },
              {
                icon: Search, color: 'from-blue-500 to-cyan-600', glow: 'rgba(59,130,246,0.3)',
                title: 'Smart Job Matching', badge: 'Live Feed',
                desc: 'Get algorithmically matched job listings based on your skill profile. Filter by match percentage, location, and salary range with live job board integration.',
                tags: ['Match Score', 'Salary Insights', 'Location Filter', 'One-Click Apply']
              },
              {
                icon: History, color: 'from-amber-500 to-orange-600', glow: 'rgba(245,158,11,0.3)',
                title: 'Resume History', badge: 'Full Archive',
                desc: 'Every version of your resume is auto-saved. Revisit, restore, or compare any past version. Never lose a great iteration again.',
                tags: ['Auto-Save', 'Version Restore', 'Change Timeline', 'Cloud Backup']
              },
              {
                icon: TrendingUp, color: 'from-rose-500 to-pink-600', glow: 'rgba(244,63,94,0.3)',
                title: 'Score Tracking', badge: 'Growth Metrics',
                desc: 'Watch your resume health score improve over time. Visual analytics show keyword growth, ATS improvement trends, and readiness ratings.',
                tags: ['Score History', 'Trend Analysis', 'Progress Charts', 'Benchmarking']
              },
              {
                icon: FileText, color: 'from-sky-500 to-blue-600', glow: 'rgba(14,165,233,0.3)',
                title: 'Cover Letter Gen', badge: 'Persona-Aligned',
                desc: 'Generate tailored cover letters in seconds. Our AI matches your tone, highlights the most relevant experience, and structures the letter for maximum impact.',
                tags: ['Tone Matching', 'Job-Tailored', 'Multiple Styles', 'Instant Export']
              },
              {
                icon: ClipboardList, color: 'from-purple-500 to-violet-600', glow: 'rgba(168,85,247,0.3)',
                title: 'AI Suggestions', badge: 'Smart Rewrites',
                desc: 'Get sentence-by-sentence improvement suggestions powered by GPT-level AI. Rewrite bullet points, strengthen weak phrases, and quantify achievements automatically.',
                tags: ['Bullet Rewrites', 'Achievement Quantify', 'Action Verbs', 'Tone Optimizer']
              },
              {
                icon: Download, color: 'from-green-500 to-emerald-600', glow: 'rgba(34,197,94,0.3)',
                title: 'Export & Reports', badge: 'Multi-Format',
                desc: 'Export your resume as a pixel-perfect PDF, generate detailed analysis reports, or share a live link. Full control over your professional documentation.',
                tags: ['PDF Export', 'Analysis Reports', 'Shareable Link', 'Print-Ready']
              }
            ].map((feat, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -6 }}
                className="reveal glass-strong border border-white/10 hover:border-white/20 rounded-3xl p-8 group cursor-pointer transition-all relative overflow-hidden"
                onClick={handleGetStarted}
                style={{ '--glow': feat.glow }}
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity" style={{ background: `radial-gradient(circle at top left, ${feat.glow}15, transparent 70%)` }} />
                <div className="flex items-start justify-between mb-6 relative z-10">
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${feat.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                    <feat.icon className="w-6 h-6 text-white" />
                  </div>
                  <span className="px-2 py-1 rounded-lg bg-white/5 border border-white/10 text-[10px] font-black uppercase tracking-wider text-gray-400">{feat.badge}</span>
                </div>
                <h3 className="text-xl font-black mb-3 relative z-10">{feat.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-5 relative z-10">{feat.desc}</p>
                <div className="flex flex-wrap gap-2 relative z-10">
                  {feat.tags.map(tag => (
                    <span key={tag} className="px-2 py-1 rounded-lg bg-white/5 text-[10px] font-bold text-gray-500 border border-white/5">{tag}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* HOW IT WORKS — 4 steps */}
          <div className="mt-32 reveal">
            <div className="text-center mb-16">
              <span className="px-4 py-2 rounded-full bg-purple-500/10 text-purple-400 text-xs font-bold uppercase tracking-widest mb-6 inline-block">Simple Process</span>
              <h2 className="text-4xl md:text-5xl font-black mb-4 tracking-tighter">HOW IT <span className="gradient-text">WORKS</span></h2>
              <p className="text-gray-500 text-lg">From upload to hired in 4 simple steps.</p>
            </div>
            <div className="relative">
              {/* Connecting line */}
              <div className="hidden lg:block absolute top-16 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {[
                  { step: '01', icon: ScanLine, color: 'from-cyan-500 to-blue-500', title: 'Upload Resume', desc: 'Drop your PDF or DOCX. Our AI instantly parses every section.' },
                  { step: '02', icon: Cpu, color: 'from-purple-500 to-pink-500', title: 'AI Analysis', desc: 'Neural scan checks ATS compatibility, keywords, and skill gaps in seconds.' },
                  { step: '03', icon: Sparkles, color: 'from-violet-500 to-indigo-500', title: 'Optimize & Build', desc: 'Apply AI suggestions, build with templates, and prep for interviews.' },
                  { step: '04', icon: Rocket, color: 'from-green-500 to-emerald-500', title: 'Apply & Get Hired', desc: 'Export your perfected resume, match jobs, and land interviews.' }
                ].map((s, i) => (
                  <div key={i} className="text-center relative">
                    <div className="relative inline-block mb-6">
                      <div className={`w-32 h-32 rounded-[2rem] bg-gradient-to-br ${s.color} flex items-center justify-center mx-auto shadow-2xl`}>
                        <s.icon className="w-12 h-12 text-white" />
                      </div>
                      <span className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-[#030712] border border-white/20 flex items-center justify-center text-xs font-black text-gray-400">{s.step}</span>
                    </div>
                    <h4 className="text-lg font-black mb-2">{s.title}</h4>
                    <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* VS Comparison Table */}
          <div className="mt-32 reveal">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-black mb-4 tracking-tighter">SMARTRESUME VS <span className="text-gray-500">TRADITIONAL</span></h2>
            </div>
            <div className="glass-strong rounded-3xl border border-white/10 overflow-hidden">
              <div className="grid grid-cols-3 bg-white/5 px-8 py-4 text-xs font-black uppercase tracking-widest">
                <span className="text-gray-500">Feature</span>
                <span className="text-cyan-400 text-center">SmartResume AI</span>
                <span className="text-gray-600 text-center">Traditional</span>
              </div>
              {[
                ['ATS Compatibility Check', true, false],
                ['Real-time AI Suggestions', true, false],
                ['11+ Professional Templates', true, false],
                ['Resume Score & Analytics', true, false],
                ['Interview Prep Questions', true, false],
                ['Smart Job Matching', true, false],
                ['Version History & Backup', true, false],
                ['One-Click PDF Export', true, true],
                ['Side-by-Side Comparison', true, false],
                ['Cover Letter Generation', true, false],
              ].map(([label, us, them], i) => (
                <div key={i} className={`grid grid-cols-3 px-8 py-4 items-center border-t border-white/5 ${i % 2 === 0 ? 'bg-white/[0.02]' : ''}`}>
                  <span className="text-sm font-medium text-gray-300">{label}</span>
                  <div className="flex justify-center">
                    {us ? <CheckCircle2 className="w-5 h-5 text-green-400" /> : <span className="text-gray-700 font-black text-lg">—</span>}
                  </div>
                  <div className="flex justify-center">
                    {them ? <CheckCircle2 className="w-5 h-5 text-gray-400" /> : <span className="text-gray-700 font-black text-lg">—</span>}
                  </div>
                </div>
              ))}
            </div>
            <div className="text-center mt-8">
              <button onClick={handleGetStarted} className="px-10 py-4 rounded-2xl bg-white text-black font-black text-lg hover:scale-105 transition-transform inline-flex items-center gap-2">
                Get the Unfair Advantage <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>

        </div>
      </section>
      {/* ============================================================ */}

      {/* Resume Templates Showcase Section */}
      <section id="templates" className="py-32 relative z-10">
        <div className="container mx-auto px-6">
          <div className="mb-16 reveal text-center max-w-3xl mx-auto">
            <span className="px-4 py-2 rounded-full bg-violet-500/10 text-violet-400 text-xs font-bold uppercase tracking-widest mb-6 inline-block">11+ Professional Templates</span>
            <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tighter">BUILD YOUR <br /><span className="gradient-text">PERFECT RESUME.</span></h2>
            <p className="text-gray-400 text-lg leading-relaxed">Choose from a curated library of ATS-optimized templates. Edit in real-time, preview instantly, and export to PDF in one click.</p>
          </div>

          {/* Template Preview Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16 reveal">
            {[
              {
                name: 'Sidebar Right',
                badge: 'Popular',
                badgeColor: 'bg-cyan-500/20 text-cyan-400',
                preview: (
                  <div className="flex h-full">
                    <div className="flex-1 p-3 space-y-2">
                      <div className="h-4 w-2/3 bg-slate-700 rounded" />
                      <div className="h-2.5 w-1/2 bg-cyan-500/50 rounded" />
                      <div className="mt-3 h-2 w-full bg-slate-700/60 rounded" />
                      <div className="h-2 w-full bg-slate-700/40 rounded" />
                      <div className="h-2 w-3/4 bg-slate-700/40 rounded" />
                      <div className="mt-3 h-2 w-full bg-slate-700/30 rounded" />
                      <div className="h-2 w-full bg-slate-700/30 rounded" />
                    </div>
                    <div className="w-1/3 bg-slate-800 p-2 space-y-2 rounded-r-xl">
                      <div className="h-2 w-full bg-cyan-500/40 rounded" />
                      <div className="h-1.5 w-3/4 bg-white/10 rounded" />
                      <div className="h-1.5 w-2/3 bg-white/10 rounded" />
                      <div className="mt-3 h-2 w-full bg-cyan-500/30 rounded" />
                      {[...Array(5)].map((_, i) => <div key={i} className="h-1.5 w-full bg-white/10 rounded" />)}
                    </div>
                  </div>
                )
              },
              {
                name: 'Two Column',
                badge: 'ATS Friendly',
                badgeColor: 'bg-green-500/20 text-green-400',
                preview: (
                  <div className="flex h-full gap-2 p-3">
                    <div className="w-2/5 space-y-2">
                      <div className="h-3 w-full bg-slate-600 rounded" />
                      <div className="h-2 w-3/4 bg-slate-700/60 rounded" />
                      <div className="mt-2 space-y-1">{[...Array(4)].map((_, i) => <div key={i} className="h-1.5 bg-slate-700/40 rounded" />)}</div>
                    </div>
                    <div className="flex-1 space-y-2">
                      <div className="h-3 w-1/2 bg-purple-500/40 rounded" />
                      <div className="h-2 w-full bg-slate-700/50 rounded" />
                      <div className="h-2 w-full bg-slate-700/30 rounded" />
                      <div className="mt-2 h-3 w-1/2 bg-purple-500/40 rounded" />
                      {[...Array(3)].map((_, i) => <div key={i} className="h-2 bg-slate-700/30 rounded" />)}
                    </div>
                  </div>
                )
              },
              {
                name: 'Modern Minimal',
                badge: 'Premium',
                badgeColor: 'bg-yellow-500/20 text-yellow-400',
                preview: (
                  <div className="p-3 space-y-3">
                    <div className="text-center space-y-1">
                      <div className="h-5 w-1/2 bg-slate-600 rounded mx-auto" />
                      <div className="h-2 w-1/3 bg-cyan-500/40 rounded mx-auto" />
                      <div className="h-1.5 w-3/4 bg-slate-700/30 rounded mx-auto" />
                    </div>
                    <div className="border-t border-slate-700 pt-2 space-y-1">
                      <div className="h-2 w-1/3 bg-slate-600 rounded" />
                      {[...Array(3)].map((_, i) => <div key={i} className="h-1.5 bg-slate-700/40 rounded" />)}
                    </div>
                    <div className="border-t border-slate-700 pt-2 space-y-1">
                      <div className="h-2 w-1/3 bg-slate-600 rounded" />
                      {[...Array(2)].map((_, i) => <div key={i} className="h-1.5 bg-slate-700/40 rounded" />)}
                    </div>
                  </div>
                )
              },
              {
                name: 'Classic Bold',
                badge: 'Executive',
                badgeColor: 'bg-orange-500/20 text-orange-400',
                preview: (
                  <div className="p-3 space-y-2">
                    <div className="border-l-4 border-slate-500 pl-2">
                      <div className="h-5 w-2/3 bg-slate-600 rounded" />
                      <div className="h-2 w-1/2 bg-slate-700/60 rounded mt-1" />
                    </div>
                    <div className="grid grid-cols-5 gap-2 mt-2">
                      <div className="col-span-2 space-y-1">
                        <div className="h-2 w-full bg-orange-500/30 rounded" />
                        {[...Array(3)].map((_, i) => <div key={i} className="h-1.5 bg-slate-700/40 rounded" />)}
                      </div>
                      <div className="col-span-3 space-y-1">
                        <div className="h-2 w-full bg-orange-500/30 rounded" />
                        {[...Array(4)].map((_, i) => <div key={i} className="h-1.5 bg-slate-700/30 rounded" />)}
                      </div>
                    </div>
                  </div>
                )
              }
            ].map((tpl, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group glass-strong border border-white/10 hover:border-violet-500/50 rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 relative"
                onClick={handleGetStarted}
              >
                {/* Template mock preview */}
                <div className="h-48 bg-[#0d1117] border-b border-white/5 relative overflow-hidden">
                  <div className="absolute inset-0 p-2 text-[8px]">{tpl.preview}</div>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d1117] via-transparent to-transparent" />
                  <div className="absolute top-3 right-3">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase ${tpl.badgeColor}`}>{tpl.badge}</span>
                  </div>
                </div>
                <div className="p-4 flex items-center justify-between">
                  <span className="font-bold text-sm text-white">{tpl.name}</span>
                  <ArrowRight className="w-4 h-4 text-gray-500 group-hover:text-violet-400 group-hover:translate-x-1 transition-all" />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Feature highlights row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 reveal mb-12">
            {[
              { icon: PanelRight, color: 'text-cyan-400', title: 'Sidebar & Two-Column', desc: 'Dark sidebar layouts with gradient backgrounds, perfectly balanced for ATS parsing.' },
              { icon: Palette, color: 'text-violet-400', title: 'Full Color Control', desc: 'Every template ships with curated color schemes. Your brand, your palette.' },
              { icon: Download, color: 'text-green-400', title: 'One-Click PDF Export', desc: 'Print-perfect A4 PDF in seconds — colors, gradients, and layouts fully preserved.' }
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-4 glass p-6 rounded-2xl border border-white/5">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center flex-shrink-0">
                  <item.icon className={`w-5 h-5 ${item.color}`} />
                </div>
                <div>
                  <h4 className="font-bold mb-1">{item.title}</h4>
                  <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center reveal">
            <button
              onClick={handleGetStarted}
              className="px-10 py-5 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-bold text-lg hover:scale-105 transition-transform shadow-[0_0_40px_-10px_rgba(139,92,246,0.6)] inline-flex items-center gap-3"
            >
              <Layout className="w-5 h-5" />
              Browse All Templates
              <ArrowRight className="w-5 h-5" />
            </button>
            <p className="mt-4 text-gray-600 text-sm">11 Standard + 100+ Advanced Premium Templates</p>
          </div>
        </div>
      </section>

      {/* Live Demo Scanning Section */}
      <section id="demo" className="py-32 relative z-10 overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="glass-strong rounded-[3rem] p-12 border border-white/10 flex flex-col lg:flex-row items-center gap-16 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-cyan-500/10 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />
            
            <div className="flex-1 reveal">
              <span className="px-4 py-2 rounded-full bg-cyan-500/10 text-cyan-400 text-xs font-bold uppercase tracking-widest mb-6 inline-block">Real-time Analysis</span>
              <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight">THE SCAN <br /><span className="text-cyan-400">THAT MATTERS.</span></h2>
              <div className="space-y-6">
                {[
                  { label: 'Semantic Extraction', score: 98 },
                  { label: 'Keyword Density', score: 92 },
                  { label: 'Visual Hierarchy', score: 87 }
                ].map((item, i) => (
                  <div key={i}>
                    <div className="flex justify-between mb-2 font-bold text-sm uppercase tracking-wider">
                      <span>{item.label}</span>
                      <span className="text-cyan-400">{item.score}%</span>
                    </div>
                    <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${item.score}%` }}
                        transition={{ duration: 1, delay: i * 0.2 }}
                        className="h-full bg-gradient-to-r from-cyan-400 to-blue-600 shadow-[0_0_15px_rgba(6,182,212,0.5)]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex-1 w-full max-w-md relative perspective-1000">
               <div className="glass p-6 rounded-2xl border border-white/10 min-h-[400px] relative preserve-3d group hover:rotate-y-12 transition-transform duration-500">
                 <div className="scanline"></div>
                 <div className="space-y-4 opacity-40">
                    <div className="h-6 w-3/4 bg-white/10 rounded" />
                    <div className="h-4 w-full bg-white/5 rounded" />
                    <div className="h-4 w-full bg-white/5 rounded" />
                    <div className="h-32 w-full bg-white/5 rounded-xl border border-dashed border-white/20 flex items-center justify-center">
                       <BarChart3 className="text-white/20 w-12 h-12" />
                    </div>
                    <div className="h-4 w-1/2 bg-white/10 rounded" />
                    <div className="h-4 w-full bg-white/5 rounded" />
                 </div>
                 
                 <motion.div 
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="absolute -top-10 -right-10 glass-strong p-6 rounded-3xl border border-white/20 shadow-2xl z-20 backdrop-blur-xl"
                 >
                    <div className="text-center">
                      <div className="text-sm text-gray-400 font-bold mb-1 uppercase">Job Match</div>
                      <div className="text-5xl font-black text-white">96%</div>
                      <div className="text-xs text-green-400 font-bold mt-2">OPTIMIZED</div>
                    </div>
                 </motion.div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-32 relative z-10 glass border-y border-white/5">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20 reveal">
            <h2 className="text-4xl md:text-5xl font-black mb-6 uppercase">User Feedback</h2>
            <div className="flex justify-center space-x-1 mb-4">
              {[...Array(5)].map((_, i) => <Sparkles key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />)}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <motion.div 
                key={i}
                className="reveal glass-strong p-8 rounded-3xl border border-white/10 relative"
                whileHover={{ scale: 1.02 }}
              >
                <p className="text-lg italic text-gray-300 mb-8 leading-relaxed">"{t.text}"</p>
                <div className="flex items-center space-x-4">
                  <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full border-2 border-cyan-400" />
                  <div>
                    <h4 className="font-bold">{t.name}</h4>
                    <p className="text-sm text-gray-500">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-40 relative z-10">
        <div className="container mx-auto px-6 reveal">
          <div className="max-w-4xl mx-auto glass-strong p-20 rounded-[4rem] text-center border border-white/10 relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-purple-600/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            <Rocket className="w-16 h-16 text-cyan-400 mx-auto mb-10 animate-bounce" />
            <h2 className="text-5xl md:text-7xl font-black mb-10 tracking-tighter">Ready to Boost <br /> Your Career?</h2>
            <p className="text-xl text-gray-400 mb-12 max-w-xl mx-auto">Join the Elite 5% of candidates who pass every ATS screening with ease.</p>
            <button 
              onClick={handleGetStarted}
              className="px-12 py-6 rounded-3xl bg-gradient-to-r from-cyan-400 via-blue-600 to-purple-600 text-white font-black text-2xl hover:scale-105 transition-transform shadow-[0_20px_60px_-15px_rgba(6,182,212,0.6)] group-hover:shadow-[0_20px_80px_-15px_rgba(168,85,247,0.6)]"
            >
              ANALYZE MY RESUME NOW
            </button>
            <div className="mt-8 flex justify-center items-center space-x-4 text-gray-500 text-sm font-bold">
              <CheckCircle2 className="w-4 h-4 text-green-400" /> <span>No Credit Card Required</span>
              <CheckCircle2 className="w-4 h-4 text-green-400" /> <span>PDF/Docx Support</span>
            </div>
          </div>
        </div>
      </section>

      {/* Modern Footer */}
      <footer className="py-24 glass border-t border-white/10 relative z-10 mt-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 mb-20">
            <div className="col-span-2">
              <div className="flex items-center space-x-2 mb-8">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-purple-600 flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <span className="text-2xl font-black">SMART<span className="text-cyan-400">RESUME</span></span>
              </div>
              <p className="text-gray-500 max-w-xs leading-relaxed mb-8 font-medium">
                The world's most advanced AI resume analytics platform for modern professionals.
              </p>
              <div className="flex space-x-4">
                {['Twitter', 'LinkedIn', 'GitHub', 'YouTube'].map(s => (
                  <div key={s} className="w-10 h-10 rounded-xl glass border border-white/5 flex items-center justify-center hover:bg-white/5 transition-colors cursor-pointer group">
                    <div className="text-xs font-bold text-gray-500 group-hover:text-white">{s[0]}</div>
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <h5 className="font-bold mb-6 uppercase tracking-widest text-xs text-cyan-400">Product</h5>
              <ul className="space-y-4 text-gray-400 text-sm font-medium">
                <li className="hover:text-white cursor-pointer transition-colors">Features</li>
                <li className="hover:text-white cursor-pointer transition-colors">Pricing</li>
                <li className="hover:text-white cursor-pointer transition-colors">Updates</li>
                <li className="hover:text-white cursor-pointer transition-colors">Chrome Extension</li>
              </ul>
            </div>

            <div>
              <h5 className="font-bold mb-6 uppercase tracking-widest text-xs text-purple-400">Company</h5>
              <ul className="space-y-4 text-gray-400 text-sm font-medium">
                <li className="hover:text-white cursor-pointer transition-colors">About</li>
                <li className="hover:text-white cursor-pointer transition-colors">Careers</li>
                <li className="hover:text-white cursor-pointer transition-colors">Contact</li>
                <li className="hover:text-white cursor-pointer transition-colors">Privacy</li>
              </ul>
            </div>

            <div>
              <h5 className="font-bold mb-6 uppercase tracking-widest text-xs text-blue-400">Resources</h5>
              <ul className="space-y-4 text-gray-400 text-sm font-medium">
                <li className="hover:text-white cursor-pointer transition-colors">Blog</li>
                <li className="hover:text-white cursor-pointer transition-colors">Help Center</li>
                <li className="hover:text-white cursor-pointer transition-colors">Documentation</li>
                <li className="hover:text-white cursor-pointer transition-colors">API</li>
              </ul>
            </div>
          </div>
          
          <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-gray-500 text-sm font-bold">
              &copy; 2026 AI HUMAN SYSTEMS. ALL RIGHTS RESERVED.
            </div>
            <div className="flex space-x-10 text-xs font-bold uppercase tracking-widest text-gray-600">
               <span className="hover:text-white cursor-pointer transition-colors">Terms of Service</span>
               <span className="hover:text-white cursor-pointer transition-colors">Cookie Policy</span>
            </div>
          </div>
        </div>
      </footer>

      {/* ============================================================ */}
      {/* WATCH DEMO MODAL                                             */}
      {/* ============================================================ */}
      {showDemo && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
          onClick={() => setShowDemo(false)}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/80 backdrop-blur-xl" />

          {/* Modal */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 30 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative w-full max-w-5xl bg-[#0a0f1e] border border-white/10 rounded-[2.5rem] overflow-hidden shadow-2xl"
            onClick={e => e.stopPropagation()}
          >
            {/* Top bar */}
            <div className="flex items-center justify-between px-8 py-5 border-b border-white/5 bg-white/[0.02]">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-purple-600 flex items-center justify-center">
                  <Play className="w-4 h-4 text-white" />
                </div>
                <span className="font-black text-lg tracking-tight">SMART<span className="text-cyan-400">RESUME</span> — Feature Demo</span>
              </div>
              <button onClick={() => setShowDemo(false)} className="w-9 h-9 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Tab nav */}
            <div className="flex gap-1 px-8 pt-6 overflow-x-auto">
              {['Upload & Analyze', 'ATS Dashboard', 'Resume Builder', 'Interview Prep', 'Job Matching'].map((tab, i) => (
                <button
                  key={i}
                  onClick={() => setDemoStep(i)}
                  className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider whitespace-nowrap transition-all ${
                    demoStep === i
                      ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                      : 'text-gray-500 hover:text-gray-300 hover:bg-white/5'
                  }`}
                >
                  {i + 1}. {tab}
                </button>
              ))}
            </div>

            {/* Step content */}
            <div className="p-8">
              <motion.div
                key={demoStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center"
              >
                {/* Left: description */}
                <div>
                  {[
                    {
                      icon: Upload, color: 'from-cyan-500 to-blue-600',
                      title: 'Upload & Instantly Analyze',
                      desc: 'Drop your PDF or DOCX resume and watch our AI parse every line in seconds. No manual input — just instant, deep analysis of your professional profile.',
                      points: ['Supports PDF, DOCX, TXT', 'Instant parsing < 10s', 'Preserves original formatting', 'Auto skill & keyword extraction']
                    },
                    {
                      icon: BarChart3, color: 'from-purple-500 to-pink-600',
                      title: 'ATS Score Dashboard',
                      desc: 'See your real ATS score broken down by keyword match, format quality, skill alignment, and readability. Know exactly what to fix and how much it will boost your score.',
                      points: ['Overall ATS score /100', 'Section-by-section breakdown', 'Missing keyword alerts', 'Industry benchmark comparison']
                    },
                    {
                      icon: Layout, color: 'from-violet-500 to-indigo-600',
                      title: 'Resume Builder with 11+ Templates',
                      desc: 'Choose from professionally designed templates, edit every field in real-time, and export a print-perfect A4 PDF. Advanced templates offer 100+ color and layout combinations.',
                      points: ['11 Standard templates', '100+ Advanced themes', 'Live WYSIWYG editing', 'A4 PDF export with colors preserved']
                    },
                    {
                      icon: MessageSquare, color: 'from-emerald-500 to-teal-600',
                      title: 'AI Interview Preparation',
                      desc: 'Get a custom set of interview questions generated directly from your resume. Practice your answers, get AI coaching on structure, and walk in fully prepared for any panel.',
                      points: ['Role-specific questions', 'STAR answer framework', 'Confidence scoring', 'Follow-up question simulation']
                    },
                    {
                      icon: Search, color: 'from-blue-500 to-cyan-600',
                      title: 'Smart Job Matching',
                      desc: 'See live job listings algorithmically matched to your resume. Each job shows a compatibility percentage so you know which roles to prioritize for maximum interview chances.',
                      points: ['Live job board integration', 'Match % per listing', 'Salary range insights', 'One-click apply redirect']
                    }
                  ][demoStep] && (() => {
                    const step = [
                      { icon: Upload, color: 'from-cyan-500 to-blue-600', title: 'Upload & Instantly Analyze', desc: 'Drop your PDF or DOCX resume and watch our AI parse every line in seconds. No manual input — just instant, deep analysis of your professional profile.', points: ['Supports PDF, DOCX, TXT', 'Instant parsing < 10s', 'Preserves original formatting', 'Auto skill & keyword extraction'] },
                      { icon: BarChart3, color: 'from-purple-500 to-pink-600', title: 'ATS Score Dashboard', desc: 'See your real ATS score broken down by keyword match, format quality, skill alignment, and readability. Know exactly what to fix and how much it will boost your score.', points: ['Overall ATS score /100', 'Section-by-section breakdown', 'Missing keyword alerts', 'Industry benchmark comparison'] },
                      { icon: Layout, color: 'from-violet-500 to-indigo-600', title: 'Resume Builder with 11+ Templates', desc: 'Choose from professionally designed templates, edit every field in real-time, and export a print-perfect A4 PDF. Advanced templates offer 100+ color and layout combinations.', points: ['11 Standard templates', '100+ Advanced themes', 'Live WYSIWYG editing', 'A4 PDF export with colors preserved'] },
                      { icon: MessageSquare, color: 'from-emerald-500 to-teal-600', title: 'AI Interview Preparation', desc: 'Get a custom set of interview questions generated directly from your resume. Practice your answers, get AI coaching on structure, and walk in fully prepared for any panel.', points: ['Role-specific questions', 'STAR answer framework', 'Confidence scoring', 'Follow-up question simulation'] },
                      { icon: Search, color: 'from-blue-500 to-cyan-600', title: 'Smart Job Matching', desc: 'See live job listings algorithmically matched to your resume. Each job shows a compatibility percentage so you know which roles to prioritize for maximum interview chances.', points: ['Live job board integration', 'Match % per listing', 'Salary range insights', 'One-click apply redirect'] }
                    ][demoStep];
                    return (
                      <>
                        <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-6 shadow-lg`}>
                          <step.icon className="w-7 h-7 text-white" />
                        </div>
                        <h3 className="text-2xl md:text-3xl font-black mb-4 leading-tight">{step.title}</h3>
                        <p className="text-gray-400 leading-relaxed mb-6">{step.desc}</p>
                        <ul className="space-y-3">
                          {step.points.map((pt, i) => (
                            <li key={i} className="flex items-center gap-3 text-sm font-medium text-gray-300">
                              <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0" /> {pt}
                            </li>
                          ))}
                        </ul>
                      </>
                    );
                  })()}
                </div>

                {/* Right: animated visual mock-up */}
                <div className="bg-[#060b18] rounded-2xl border border-white/5 p-6 min-h-[300px] relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-purple-500/5" />

                  {demoStep === 0 && (
                    <div className="relative z-10 space-y-4">
                      <div className="border-2 border-dashed border-white/10 rounded-2xl p-8 text-center flex flex-col items-center gap-3">
                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
                          <Upload className="w-8 h-8 text-white" />
                        </div>
                        <p className="font-bold text-gray-300">Drop your resume here</p>
                        <p className="text-xs text-gray-600">PDF, DOCX, TXT supported</p>
                        <div className="px-6 py-2 rounded-xl bg-cyan-500/20 border border-cyan-500/30 text-cyan-400 text-xs font-black uppercase tracking-widest">Browse File</div>
                      </div>
                      <div className="flex items-center gap-3 bg-green-500/10 border border-green-500/20 rounded-xl p-3">
                        <CheckCircle2 className="w-5 h-5 text-green-400" />
                        <div>
                          <p className="text-xs font-black text-green-400">resume_john_doe.pdf</p>
                          <p className="text-[10px] text-gray-500">Parsed successfully — 847 words, 3 sections detected</p>
                        </div>
                      </div>
                      <motion.div animate={{ width: ['0%', '100%'] }} transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }} className="h-1 bg-gradient-to-r from-cyan-400 to-blue-600 rounded-full" />
                    </div>
                  )}

                  {demoStep === 1 && (
                    <div className="relative z-10 space-y-3">
                      <div className="flex justify-between items-center mb-4">
                        <span className="text-xs font-black uppercase tracking-widest text-gray-500">ATS Score</span>
                        <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-3xl font-black text-cyan-400">94<span className="text-lg text-gray-500">/100</span></motion.span>
                      </div>
                      {[{ label: 'Keyword Match', val: 94, c: 'from-cyan-400 to-blue-500' }, { label: 'Format Quality', val: 88, c: 'from-purple-400 to-pink-500' }, { label: 'Skill Alignment', val: 91, c: 'from-green-400 to-cyan-500' }, { label: 'Readability', val: 96, c: 'from-yellow-400 to-orange-500' }].map((item, i) => (
                        <div key={i}>
                          <div className="flex justify-between mb-1 text-xs font-bold"><span className="text-gray-400">{item.label}</span><span className="text-white">{item.val}%</span></div>
                          <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                            <motion.div initial={{ width: 0 }} animate={{ width: `${item.val}%` }} transition={{ duration: 0.8, delay: i * 0.2 }} className={`h-full bg-gradient-to-r ${item.c} rounded-full`} />
                          </div>
                        </div>
                      ))}
                      <div className="mt-4 p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-xl text-xs text-yellow-300 font-medium flex gap-2">
                        <Sparkles className="w-4 h-4 flex-shrink-0 mt-0.5" /> Add "Machine Learning" keyword to boost score to 98%
                      </div>
                    </div>
                  )}

                  {demoStep === 2 && (
                    <div className="relative z-10">
                      <div className="grid grid-cols-2 gap-2 mb-3">
                        {['Sidebar Right', 'Two Column', 'Modern Minimal', 'Classic Bold'].map((t, i) => (
                          <div key={i} className={`rounded-xl border p-3 text-center text-[10px] font-black uppercase tracking-wider cursor-pointer transition-all ${i === 0 ? 'border-violet-500/50 bg-violet-500/10 text-violet-400' : 'border-white/5 bg-white/[0.02] text-gray-600 hover:border-white/20'}`}>{t}</div>
                        ))}
                      </div>
                      <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3 space-y-2">
                        <div className="flex gap-2">
                          <div className="flex-1 space-y-1.5">
                            <div className="h-3 w-2/3 bg-violet-500/40 rounded" />
                            <div className="h-2 w-1/2 bg-white/20 rounded" />
                            <div className="h-1.5 w-full bg-white/10 rounded" />
                            <div className="h-1.5 w-full bg-white/10 rounded" />
                          </div>
                          <div className="w-1/3 bg-slate-800 rounded-lg p-2 space-y-1.5">
                            <div className="h-1.5 w-full bg-cyan-500/30 rounded" />
                            <div className="h-1 w-3/4 bg-white/10 rounded" />
                            <div className="h-1 w-2/3 bg-white/10 rounded" />
                          </div>
                        </div>
                        <div className="flex justify-end">
                          <span className="text-[9px] font-black uppercase tracking-widest text-violet-400 bg-violet-500/10 px-2 py-1 rounded">Live Preview ✓</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {demoStep === 3 && (
                    <div className="relative z-10 space-y-3">
                      <p className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-2">AI-Generated Questions</p>
                      {[
                        { q: 'Tell me about your experience managing cross-functional teams.', tag: 'Leadership' },
                        { q: 'How did you reduce marketing costs by 30% at your last role?', tag: 'Achievement' },
                        { q: 'Describe your approach to A/B testing campaigns.', tag: 'Technical' }
                      ].map((item, i) => (
                        <div key={i} className="p-3 rounded-xl bg-white/[0.03] border border-white/5 hover:border-white/10 transition-colors">
                          <div className="flex justify-between items-start gap-2 mb-1">
                            <p className="text-xs text-gray-300 leading-relaxed">{item.q}</p>
                          </div>
                          <span className={`text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full ${i === 0 ? 'bg-cyan-500/10 text-cyan-400' : i === 1 ? 'bg-green-500/10 text-green-400' : 'bg-purple-500/10 text-purple-400'}`}>{item.tag}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {demoStep === 4 && (
                    <div className="relative z-10 space-y-3">
                      <p className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-2">Matched Jobs — 94% Profile Fit</p>
                      {[
                        { title: 'Senior Marketing Manager', company: 'TechCorp Inc.', match: 96, salary: '$90K–$120K', location: 'Remote' },
                        { title: 'Growth Marketing Lead', company: 'Startup XYZ', match: 91, salary: '$80K–$100K', location: 'New York, NY' },
                        { title: 'Digital Marketing Director', company: 'Agency Pro', match: 88, salary: '$100K–$130K', location: 'San Francisco, CA' }
                      ].map((job, i) => (
                        <div key={i} className="p-3 rounded-xl bg-white/[0.03] border border-white/5 hover:border-cyan-500/20 transition-colors group">
                          <div className="flex justify-between items-start">
                            <div>
                              <p className="text-xs font-black text-white">{job.title}</p>
                              <p className="text-[10px] text-gray-500">{job.company} · {job.location}</p>
                              <p className="text-[10px] text-gray-600 mt-0.5">{job.salary}</p>
                            </div>
                            <span className={`text-[10px] font-black px-2 py-1 rounded-lg ${job.match >= 95 ? 'bg-green-500/20 text-green-400' : job.match >= 90 ? 'bg-cyan-500/20 text-cyan-400' : 'bg-yellow-500/20 text-yellow-400'}`}>{job.match}% match</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            </div>

            {/* Bottom nav */}
            <div className="flex items-center justify-between px-8 py-5 border-t border-white/5 bg-white/[0.02]">
              <button
                onClick={() => setDemoStep(Math.max(0, demoStep - 1))}
                disabled={demoStep === 0}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed transition-all text-sm font-bold"
              >
                <ChevronLeft className="w-4 h-4" /> Previous
              </button>

              {/* Progress dots */}
              <div className="flex gap-2">
                {[0, 1, 2, 3, 4].map(i => (
                  <button key={i} onClick={() => setDemoStep(i)} className={`rounded-full transition-all ${i === demoStep ? 'w-6 h-2 bg-cyan-400' : 'w-2 h-2 bg-white/20 hover:bg-white/40'}`} />
                ))}
              </div>

              {demoStep < 4 ? (
                <button
                  onClick={() => setDemoStep(Math.min(4, demoStep + 1))}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-400 border border-cyan-500/30 transition-all text-sm font-bold"
                >
                  Next <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={() => { setShowDemo(false); handleGetStarted(); }}
                  className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-black hover:scale-105 transition-transform"
                >
                  Get Started Free <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
      {/* ============================================================ */}

    </div>
  );
};

export default Landing;

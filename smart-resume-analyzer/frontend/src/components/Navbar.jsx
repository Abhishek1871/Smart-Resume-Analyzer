import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Briefcase,
  FileText,
  MessageSquare,
  Bell,
  User,
  LogOut,
  Menu,
  X,
  Zap,
  Crown,
  Settings,
  Edit2,
  Check
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import logo from '../assets/logo.png';

const Navbar = () => {
  const { user, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [showPricing, setShowPricing] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard?tab=analyze' },
    { name: 'Job Matches', icon: Briefcase, path: '/dashboard?tab=jobs' },
    { name: 'Cover Letters', icon: FileText, path: '/dashboard?tab=cover-letter' },
    { name: 'Interview Prep', icon: MessageSquare, path: '/dashboard?tab=interview' },
  ];

  const notifications = [
    { id: 1, title: 'Resume analyzed successfully', time: '2 min ago', unread: true },
    { id: 2, title: 'New job match found', time: '1 hour ago', unread: true },
    { id: 3, title: 'Profile updated', time: '2 hours ago', unread: false },
  ];

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="sticky top-0 z-50 glass border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/dashboard?tab=analyze">
            <motion.div
              className="flex items-center space-x-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center overflow-hidden border border-white/20">
                <img src={logo} alt="Logo" className="w-full h-full object-cover" />
              </div>
              <span className="text-xl font-bold gradient-text">Resume Analyzer</span>
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <Link key={item.name} to={item.path}>
                <motion.div
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                    location.pathname + location.search === item.path
                      ? 'bg-neon-blue/20 text-neon-blue'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <item.icon className="w-4 h-4" />
                  <span className="text-sm font-medium">{item.name}</span>
                </motion.div>
              </Link>
            ))}
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-4">
            {/* Upgrade Button */}
            <motion.button
              onClick={() => setShowPricing(true)}
              className="hidden sm:flex items-center space-x-2 px-4 py-2 rounded-lg bg-gradient-to-r from-neon-purple to-neon-pink text-white text-sm font-medium"
              whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(168, 85, 247, 0.5)' }}
              whileTap={{ scale: 0.95 }}
            >
              <Crown className="w-4 h-4" />
              <span>Upgrade to Pro</span>
            </motion.button>

            {/* Notifications */}
            <div className="relative">
              <motion.button
                className="relative p-2 rounded-lg hover:bg-white/5 text-gray-400 hover:text-white"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setNotificationsOpen(!notificationsOpen)}
              >
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-neon-pink rounded-full animate-pulse" />
              </motion.button>

              <AnimatePresence>
                {notificationsOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 mt-2 w-80 glass-strong rounded-xl overflow-hidden"
                  >
                    <div className="p-4 border-b border-white/10">
                      <h3 className="font-semibold text-white">Notifications</h3>
                    </div>
                    <div className="max-h-64 overflow-y-auto">
                      {notifications.map((notif) => (
                        <div
                          key={notif.id}
                          className={`p-4 hover:bg-white/5 cursor-pointer border-b border-white/5 ${
                            notif.unread ? 'bg-neon-blue/5' : ''
                          }`}
                        >
                          <p className="text-sm text-white">{notif.title}</p>
                          <p className="text-xs text-gray-400 mt-1">{notif.time}</p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* User Avatar */}
            <div className="relative">
              <motion.button
                className="flex items-center space-x-2 p-1 rounded-full hover:bg-white/5 relative group"
                whileHover={{ scale: 1.05 }}
                onClick={() => setUserMenuOpen(!userMenuOpen)}
              >
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center overflow-hidden border border-white/10 group-hover:border-neon-blue/50 transition-colors">
                  {user?.photoURL ? (
                    <img
                      src={user.photoURL}
                      alt="User"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <User className="w-5 h-5 text-white" />
                  )}
                </div>
                <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full bg-neon-blue border-2 border-[#030712] flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform">
                  <Edit2 className="w-2 h-2 text-white" />
                </div>
              </motion.button>

              <AnimatePresence>
                {userMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 mt-2 w-48 glass-strong rounded-xl overflow-hidden"
                  >
                    <div className="p-4 border-b border-white/10 group">
                      <div className="flex items-center justify-between mb-1">
                        <p className="font-medium text-white truncate">{user?.displayName || user?.name || user?.email?.split('@')[0]}</p>
                        <Edit2 className="w-3 h-3 text-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                      <p className="text-[10px] text-gray-400 flex items-center gap-1">
                        <Zap className="w-3 h-3 text-cyan-400" />
                        {user?.plan || 'Free Plan'}
                      </p>
                    </div>
                    <Link 
                      to="/dashboard?profile=true" 
                      onClick={() => setUserMenuOpen(false)} 
                      className="w-full flex items-center space-x-2 px-4 py-3 text-gray-300 hover:bg-white/5 transition-colors border-b border-white/5"
                    >
                      <User className="w-4 h-4" />
                      <span>My Profile</span>
                    </Link>
                    <Link 
                      to="/dashboard?profile=true" 
                      onClick={() => setUserMenuOpen(false)} 
                      className="w-full flex items-center space-x-2 px-4 py-3 text-gray-300 hover:bg-white/5 transition-colors border-b border-white/5"
                    >
                      <Settings className="w-4 h-4" />
                      <span>Settings</span>
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center space-x-2 px-4 py-3 text-red-400 hover:bg-white/5"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Sign Out</span>
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              className="md:hidden p-2 rounded-lg hover:bg-white/5 text-gray-400"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </motion.button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass border-t border-white/10"
          >
            <div className="px-4 py-4 space-y-2">
              {navItems.map((item) => (
                <Link key={item.name} to={item.path}>
                  <motion.div
                    className={`flex items-center space-x-3 px-4 py-3 rounded-lg ${
                      location.pathname === item.path
                        ? 'bg-neon-blue/20 text-neon-blue'
                        : 'text-gray-400'
                    }`}
                    whileTap={{ scale: 0.98 }}
                  >
                    <item.icon className="w-5 h-5" />
                    <span>{item.name}</span>
                  </motion.div>
                </Link>
              ))}
              <motion.button
                onClick={() => {
                  setShowPricing(true);
                  setMobileMenuOpen(false);
                }}
                className="w-full flex items-center justify-center space-x-2 px-4 py-3 rounded-lg bg-gradient-to-r from-neon-purple to-neon-pink text-white mt-4"
                whileTap={{ scale: 0.98 }}
              >
                <Crown className="w-4 h-4" />
                <span>Upgrade to Pro</span>
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Pricing Modal */}
      {/* Pricing Modal */}
      {createPortal(
        <AnimatePresence>
          {showPricing && (
            <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="glass-strong rounded-3xl max-w-6xl w-full p-6 sm:p-10 border border-white/10 relative my-auto"
              >
                <button onClick={() => setShowPricing(false)} className="absolute top-4 right-4 p-2 rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-colors z-50">
                  <X className="w-6 h-6" />
                </button>
                
                <div className="text-center mb-12 mt-4">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-neon-purple to-neon-pink mb-4 shadow-[0_0_30px_rgba(168,85,247,0.4)]">
                    <Crown className="w-8 h-8 text-white" />
                  </div>
                  <h2 className="text-3xl md:text-5xl font-black text-white mb-4 tracking-tight">Choose Your Pro Plan</h2>
                  <p className="text-gray-400 max-w-xl mx-auto text-lg">Invest in your career. Land interviews 5x faster with premium AI tools and ATS templates.</p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
                  {/* 1 Month */}
                  <div className="bg-white/5 rounded-2xl p-6 border border-white/10 hover:border-white/30 transition-all hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(0,0,0,0.5)] flex flex-col h-full">
                    <h3 className="text-lg font-bold text-gray-400 mb-2">1 Month</h3>
                    <div className="text-4xl font-black text-white mb-2">₹199<span className="text-sm font-normal text-gray-400">/mo</span></div>
                    <p className="text-xs text-gray-500 mb-6 flex-grow">Billed monthly. Cancel anytime.</p>
                    
                    <Link 
                      to="/billing" 
                      state={{ plan: { name: 'Pro Premium (1 Month)', price: '₹199', months: 1 } }}
                      onClick={() => setShowPricing(false)} 
                      className="w-full py-3 rounded-xl bg-white/10 hover:bg-white/20 transition-colors text-white font-bold text-center block"
                    >
                      Buy 1 Month
                    </Link>
                  </div>

                  {/* 3 Months */}
                  <div className="bg-white/5 rounded-2xl p-6 border border-white/10 hover:border-neon-purple/50 transition-all hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(168,85,247,0.1)] flex flex-col h-full relative">
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-white/20 px-3 py-1 rounded-full text-[10px] font-black text-white tracking-widest uppercase">
                      Save 15%
                    </div>
                    <h3 className="text-lg font-bold text-gray-400 mb-2">3 Months</h3>
                    <div className="text-4xl font-black text-white mb-2">₹499<span className="text-sm font-normal text-gray-400">/qtr</span></div>
                    <p className="text-xs text-gray-500 mb-6 flex-grow">₹166/mo. Billed quarterly.</p>
                    
                    <Link 
                      to="/billing" 
                      state={{ plan: { name: 'Pro Premium (3 Months)', price: '₹499', months: 3 } }}
                      onClick={() => setShowPricing(false)} 
                      className="w-full py-3 rounded-xl bg-white/10 hover:bg-neon-purple/20 hover:text-neon-purple transition-colors text-white font-bold text-center block"
                    >
                      Buy 3 Months
                    </Link>
                  </div>

                  {/* 6 Months - MOST POPULAR */}
                  <div className="bg-gradient-to-b from-neon-purple/20 to-neon-pink/10 rounded-2xl p-6 border-2 border-neon-purple relative hover:-translate-y-4 hover:shadow-[0_20px_40px_rgba(168,85,247,0.3)] transition-all flex flex-col h-full transform-style-3d">
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-neon-purple to-neon-pink px-4 py-1.5 rounded-full text-xs font-black text-white tracking-widest uppercase shadow-[0_0_20px_rgba(168,85,247,0.5)]">
                      Most Popular
                    </div>
                    <h3 className="text-lg font-bold text-neon-purple mb-2">6 Months</h3>
                    <div className="text-4xl font-black text-white mb-2">₹799<span className="text-sm font-normal text-gray-400">/6mo</span></div>
                    <p className="text-xs text-gray-400 mb-6 flex-grow">₹133/mo. Save 33% instantly.</p>
                    
                    <Link 
                      to="/billing" 
                      state={{ plan: { name: 'Pro Premium (6 Months)', price: '₹799', months: 6 } }}
                      onClick={() => setShowPricing(false)} 
                      className="w-full py-3 rounded-xl bg-gradient-to-r from-neon-purple to-neon-pink text-white font-black hover:shadow-[0_0_20px_rgba(168,85,247,0.4)] transition-all transform hover:scale-[1.02] active:scale-95 text-center block shadow-lg"
                    >
                      Buy 6 Months
                    </Link>
                  </div>

                  {/* 1 Year */}
                  <div className="bg-white/5 rounded-2xl p-6 border border-white/10 hover:border-neon-blue/50 transition-all hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(56,189,248,0.1)] flex flex-col h-full relative">
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-neon-blue to-cyan-400 px-3 py-1 rounded-full text-[10px] font-black text-black tracking-widest uppercase">
                      Best Value - 50% Off
                    </div>
                    <h3 className="text-lg font-bold text-gray-400 mb-2">1 Year</h3>
                    <div className="text-4xl font-black text-white mb-2">₹1199<span className="text-sm font-normal text-gray-400">/yr</span></div>
                    <p className="text-xs text-gray-500 mb-6 flex-grow">₹99/mo. Billed annually.</p>
                    
                    <Link 
                      to="/billing" 
                      state={{ plan: { name: 'Pro Premium (1 Year)', price: '₹1199', months: 12 } }}
                      onClick={() => setShowPricing(false)} 
                      className="w-full py-3 rounded-xl bg-white/10 hover:bg-neon-blue/20 hover:text-neon-blue transition-colors text-white font-bold text-center block"
                    >
                      Buy 1 Year
                    </Link>
                  </div>
                </div>
                
                <div className="mt-12 max-w-4xl mx-auto border-t border-white/10 pt-8 flex flex-wrap justify-center gap-x-8 gap-y-4">
                  <div className="flex items-center text-gray-300 text-sm font-medium"><Check className="w-4 h-4 text-neon-pink mr-2" /> Unlimited AI Analysis</div>
                  <div className="flex items-center text-gray-300 text-sm font-medium"><Check className="w-4 h-4 text-neon-pink mr-2" /> All Premium ATS Templates</div>
                  <div className="flex items-center text-gray-300 text-sm font-medium"><Check className="w-4 h-4 text-neon-pink mr-2" /> Custom Color Shading</div>
                  <div className="flex items-center text-gray-300 text-sm font-medium"><Check className="w-4 h-4 text-neon-pink mr-2" /> Priority AI Cover Letters</div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </motion.nav>
  );
};

export default Navbar;

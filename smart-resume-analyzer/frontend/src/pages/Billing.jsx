import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import { CreditCard, Building2, Smartphone, ArrowLeft, ShieldCheck, Lock, CheckCircle2 } from 'lucide-react';
import logo from '../assets/logo.png';

const Billing = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [paymentMethod, setPaymentMethod] = useState('upi'); 
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [qrTimestamp, setQrTimestamp] = useState(Date.now());

  // Get plan from navigation state or default
  const plan = location.state?.plan || { name: 'Pro Premium (1 Month)', price: '₹149', months: 1 };
  const rawPrice = plan.price.replace(/[^0-9]/g, '');

  // Regenerate QR dynamically to simulate live QR session
  useEffect(() => {
    if (paymentMethod === 'upi') {
      const interval = setInterval(() => setQrTimestamp(Date.now()), 15000);
      return () => clearInterval(interval);
    }
  }, [paymentMethod]);

  const handlePayment = (e) => {
    e.preventDefault();
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setPaymentSuccess(true);
      setTimeout(() => navigate('/dashboard'), 3000);
    }, 2500);
  };

  if (paymentSuccess) {
    return (
      <div className="min-h-screen bg-[#030712] flex items-center justify-center p-4">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="glass-strong rounded-3xl p-12 text-center max-w-md w-full border border-green-500/30 shadow-[0_0_50px_rgba(34,197,94,0.2)]"
        >
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
            className="w-24 h-24 bg-gradient-to-br from-green-400 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-green-500/50"
          >
            <CheckCircle2 className="w-12 h-12 text-white" />
          </motion.div>
          <h2 className="text-3xl font-black text-white mb-2">Payment Successful!</h2>
          <p className="text-gray-400 mb-8">Your account has been upgraded to {plan.name}.</p>
          <div className="text-sm text-green-400 animate-pulse font-medium">Redirecting to Dashboard...</div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-64px)] bg-[#030712] py-6 sm:py-12 px-4 relative overflow-hidden">
      {/* 3D Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-purple/20 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-blue/20 rounded-full blur-[120px]"></div>
      </div>

      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-8 items-start">
        
        {/* Left Side: Order Summary (3D Tilt Effect) */}
        <motion.div 
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="w-full lg:w-1/3 perspective-[1000px]"
        >
          <motion.div 
            whileHover={{ rotateX: 5, rotateY: -5 }}
            className="glass-strong rounded-3xl p-6 sm:p-8 border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] transform-style-3d relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-neon-blue to-neon-purple"></div>
            <button onClick={() => navigate('/dashboard')} className="flex items-center text-gray-400 hover:text-white mb-8 transition-colors">
              <ArrowLeft className="w-4 h-4 mr-2" /> Back
            </button>

            <div className="flex items-center gap-3 mb-8">
              <div className="w-8 h-8 rounded-lg bg-cyan-500/10 flex items-center justify-center p-1.5 border border-cyan-500/20">
                <img src={logo} alt="Logo" className="w-full h-full object-contain" />
              </div>
              <h2 className="text-xl font-black text-white uppercase tracking-wider">Order Summary</h2>
            </div>
            
            <div className="bg-white/5 rounded-2xl p-6 border border-white/10 mb-6 backdrop-blur-md">
              <div className="flex justify-between items-center mb-4">
                <span className="text-gray-300 font-medium">{plan.name}</span>
                <span className="text-white font-bold">{plan.price}</span>
              </div>
              <div className="flex justify-between items-center text-sm text-gray-400 mb-4 pb-4 border-b border-white/10">
                <span>GST (18%)</span>
                <span>₹{Math.round(parseInt(rawPrice) * 0.18)}</span>
              </div>
              <div className="flex justify-between items-center text-xl">
                <span className="font-bold text-white">Total</span>
                <span className="font-black text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple">
                  ₹{parseInt(rawPrice) + Math.round(parseInt(rawPrice) * 0.18)}
                </span>
              </div>
            </div>

            <div className="space-y-4 text-sm text-gray-400">
              <div className="flex items-center">
                <ShieldCheck className="w-5 h-5 text-green-400 mr-3 flex-shrink-0" />
                <span>256-bit SSL Secure Checkout</span>
              </div>
              <div className="flex items-center">
                <Lock className="w-5 h-5 text-blue-400 mr-3 flex-shrink-0" />
                <span>End-to-End Encrypted Payment</span>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Side: Payment Methods */}
        <motion.div 
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="w-full lg:w-2/3"
        >
          <div className="glass-strong rounded-3xl p-6 sm:p-8 border border-white/10 shadow-2xl relative z-10 overflow-hidden">
            <h2 className="text-2xl font-black text-white mb-8">Select Payment Method</h2>
            
            <div className="flex space-x-4 mb-8 border-b border-white/10 pb-4 overflow-x-auto custom-scrollbar">
              <button 
                onClick={() => setPaymentMethod('upi')}
                className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-bold whitespace-nowrap transition-all ${paymentMethod === 'upi' ? 'bg-gradient-to-r from-neon-blue to-neon-purple text-white shadow-[0_0_20px_rgba(168,85,247,0.3)] scale-105' : 'bg-white/5 text-gray-400 hover:bg-white/10'}`}
              >
                <Smartphone className="w-5 h-5" />
                <span>UPI / Online</span>
              </button>
              <button 
                onClick={() => setPaymentMethod('card')}
                className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-bold whitespace-nowrap transition-all ${paymentMethod === 'card' ? 'bg-gradient-to-r from-neon-blue to-neon-purple text-white shadow-[0_0_20px_rgba(168,85,247,0.3)] scale-105' : 'bg-white/5 text-gray-400 hover:bg-white/10'}`}
              >
                <CreditCard className="w-5 h-5" />
                <span>Credit / Debit Card</span>
              </button>
              <button 
                onClick={() => setPaymentMethod('bank')}
                className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-bold whitespace-nowrap transition-all ${paymentMethod === 'bank' ? 'bg-gradient-to-r from-neon-blue to-neon-purple text-white shadow-[0_0_20px_rgba(168,85,247,0.3)] scale-105' : 'bg-white/5 text-gray-400 hover:bg-white/10'}`}
              >
                <Building2 className="w-5 h-5" />
                <span>Net Banking</span>
              </button>
            </div>

            <AnimatePresence mode="wait">
              {/* UPI Section */}
              {paymentMethod === 'upi' && (
                <motion.div 
                  key="upi"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="flex flex-col items-center justify-center py-8"
                >
                  <div className="bg-white p-4 rounded-3xl shadow-[0_0_40px_rgba(255,255,255,0.1)] mb-6 relative group">
                    <div className="absolute inset-0 bg-gradient-to-r from-neon-blue to-neon-purple rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity blur-md -z-10"></div>
                    <img 
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=upi://pay?pa=resumeanalyzer@okicici&pn=SmartResume&am=${rawPrice}&cu=INR&ts=${qrTimestamp}`} 
                      alt="UPI QR Code" 
                      className="w-48 h-48 rounded-xl"
                    />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">Scan with any UPI App</h3>
                  <div className="flex gap-4 mb-8">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/e/e1/UPI-Logo-vector.svg" alt="UPI" className="h-6 object-contain bg-white px-2 py-1 rounded" />
                    <img src="https://upload.wikimedia.org/wikipedia/commons/f/f2/Google_Pay_Logo.svg" alt="GPay" className="h-6 object-contain bg-white px-2 py-1 rounded" />
                    <img src="https://upload.wikimedia.org/wikipedia/commons/2/24/Paytm_Logo_%28standalone%29.svg" alt="Paytm" className="h-6 object-contain bg-white px-2 py-1 rounded" />
                  </div>
                  
                  <div className="w-full flex items-center justify-center space-x-4">
                    <div className="h-px bg-white/20 flex-1"></div>
                    <span className="text-gray-400 text-sm uppercase font-bold tracking-widest">OR</span>
                    <div className="h-px bg-white/20 flex-1"></div>
                  </div>

                  <form onSubmit={handlePayment} className="w-full mt-6 space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Enter UPI ID</label>
                      <input type="text" required placeholder="username@upi" className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-neon-purple transition-colors" />
                    </div>
                    <button type="submit" disabled={isProcessing} className="w-full py-4 rounded-xl bg-gradient-to-r from-neon-purple to-neon-pink text-white font-black text-lg uppercase tracking-wider hover:shadow-[0_0_30px_rgba(168,85,247,0.4)] transition-all transform hover:scale-[1.02] active:scale-95 flex justify-center items-center">
                      {isProcessing ? <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div> : `Pay ₹${parseInt(rawPrice) + Math.round(parseInt(rawPrice) * 0.18)}`}
                    </button>
                  </form>
                </motion.div>
              )}

              {/* Card Section */}
              {paymentMethod === 'card' && (
                <motion.form 
                  key="card"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  onSubmit={handlePayment} 
                  className="space-y-6"
                >
                  <div className="relative h-48 w-full max-w-sm mx-auto bg-gradient-to-br from-gray-800 to-black rounded-2xl shadow-2xl p-6 mb-8 border border-white/10 transform-style-3d perspective-1000 rotate-y-12 rotate-x-6 hover:rotate-0 transition-transform duration-500">
                    <div className="w-12 h-8 bg-yellow-400/80 rounded mb-6"></div>
                    <div className="text-xl font-mono text-white/80 mb-2 tracking-widest">#### #### #### ####</div>
                    <div className="flex justify-between items-end">
                      <div>
                        <div className="text-[10px] text-white/50 uppercase mb-1">Card Holder</div>
                        <div className="text-sm font-bold text-white uppercase">Your Name</div>
                      </div>
                      <div>
                        <div className="text-[10px] text-white/50 uppercase mb-1">Expires</div>
                        <div className="text-sm font-bold text-white">MM/YY</div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Card Number</label>
                    <input type="text" required placeholder="0000 0000 0000 0000" className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-neon-purple transition-colors font-mono" />
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Expiry Date</label>
                      <input type="text" required placeholder="MM/YY" className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-neon-purple transition-colors font-mono" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">CVV</label>
                      <input type="password" required placeholder="***" maxLength="3" className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-neon-purple transition-colors font-mono" />
                    </div>
                  </div>
                  <button type="submit" disabled={isProcessing} className="w-full py-4 rounded-xl bg-gradient-to-r from-neon-purple to-neon-pink text-white font-black text-lg uppercase tracking-wider hover:shadow-[0_0_30px_rgba(168,85,247,0.4)] transition-all transform hover:scale-[1.02] active:scale-95 flex justify-center items-center">
                    {isProcessing ? <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div> : `Pay ₹${parseInt(rawPrice) + Math.round(parseInt(rawPrice) * 0.18)}`}
                  </button>
                </motion.form>
              )}

              {/* Net Banking Section */}
              {paymentMethod === 'bank' && (
                <motion.form 
                  key="bank"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  onSubmit={handlePayment} 
                  className="space-y-6"
                >
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    {['SBI', 'HDFC', 'ICICI', 'Axis'].map(bank => (
                      <div key={bank} className="bg-white/5 border border-white/10 rounded-xl p-4 text-center cursor-pointer hover:bg-neon-purple/20 hover:border-neon-purple transition-colors">
                        <Building2 className="w-8 h-8 mx-auto text-gray-400 mb-2" />
                        <span className="text-sm font-bold text-white">{bank}</span>
                      </div>
                    ))}
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Or select from all banks</label>
                    <select className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-neon-purple transition-colors appearance-none">
                      <option value="">Select Bank</option>
                      <option value="sbi">State Bank of India</option>
                      <option value="hdfc">HDFC Bank</option>
                      <option value="icici">ICICI Bank</option>
                      <option value="axis">Axis Bank</option>
                      <option value="pnb">Punjab National Bank</option>
                    </select>
                  </div>
                  <button type="submit" disabled={isProcessing} className="w-full py-4 mt-8 rounded-xl bg-gradient-to-r from-neon-purple to-neon-pink text-white font-black text-lg uppercase tracking-wider hover:shadow-[0_0_30px_rgba(168,85,247,0.4)] transition-all transform hover:scale-[1.02] active:scale-95 flex justify-center items-center">
                    {isProcessing ? <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div> : `Pay ₹${parseInt(rawPrice) + Math.round(parseInt(rawPrice) * 0.18)}`}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>

          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Billing;

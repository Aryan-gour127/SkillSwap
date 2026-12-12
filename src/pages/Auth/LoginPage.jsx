import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Sparkles, ArrowRight, ShieldCheck, User } from 'lucide-react';
import { Button } from '../../components/common/Button';
import { SkillSwapLogo, Starburst, ComicBadge } from '../../components/common/GraphicAccents';
import { useApp } from '../../context/AppContext';

export const LoginPage = () => {
  const { switchUser, users, showToast } = useApp();
  const [email, setEmail] = useState('aryan.gour@iitd.ac.in');
  const [password, setPassword] = useState('demo1234');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    const found = users.find(u => u.email.toLowerCase() === email.trim().toLowerCase());
    if (found) {
      switchUser(found.id);
      showToast(`Welcome back, ${found.name.split(' ')[0]}! Logged into SkillSwap.`);
    } else {
      showToast("Signed in with demo session. Explore SkillSwap!", "info");
    }
    navigate('/dashboard');
  };

  const handleQuickDemo = (userId) => {
    switchUser(userId);
    const user = users.find(u => u.id === userId);
    if (user) {
      showToast(`Logged in as demo persona: ${user.name}`);
    }
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-cream-100 flex flex-col justify-between py-8 px-4 sm:px-6 select-none relative overflow-hidden">
      <Starburst className="absolute top-10 right-10 w-28 h-28 text-sun-400 opacity-20" points={14} />

      <div className="max-w-md w-full mx-auto space-y-6">
        {/* Logo */}
        <div className="text-center">
          <Link to="/" className="inline-block">
            <SkillSwapLogo size="lg" />
          </Link>
          <h2 className="font-display font-black text-2xl text-charcoal-900 mt-4">
            Welcome back to SkillSwap
          </h2>
          <p className="font-mono text-xs text-charcoal-600 mt-1">
            Access your campus skill exchanges and credit wallet
          </p>
        </div>

        {/* 1-Click Demo Personas Bar */}
        <div className="border-2 border-charcoal-900 bg-sun-100 p-4 shadow-editorial-sm space-y-2">
          <div className="flex items-center justify-between font-mono text-xs font-bold text-charcoal-900">
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-coral-600" />
              Instant Demo Access:
            </span>
            <span className="text-[10px] bg-sun-300 px-1 border border-charcoal-900">
              1-CLICK
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleQuickDemo("user-aryan-1")}
              className="p-2 text-left bg-white border border-charcoal-900 hover:bg-coral-50 transition-colors"
            >
              <div className="font-display font-bold text-xs text-charcoal-900">Aryan Gour (Demo)</div>
              <div className="font-mono text-[10px] text-charcoal-500">IIT Delhi · 248 CR</div>
            </button>
            <button
              type="button"
              onClick={() => handleQuickDemo("user-2")}
              className="p-2 text-left bg-white border border-charcoal-900 hover:bg-coral-50 transition-colors"
            >
              <div className="font-display font-bold text-xs text-charcoal-900">Aarav Sharma</div>
              <div className="font-mono text-[10px] text-charcoal-500">DTU · 310 CR</div>
            </button>
          </div>
        </div>

        {/* Main Login Form */}
        <div className="border-3 border-charcoal-900 bg-white p-6 sm:p-8 shadow-editorial-lg space-y-5">
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block font-mono text-xs uppercase tracking-wider font-bold text-charcoal-800 mb-1">
                College Email:
              </label>
              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="student@college.ac.in"
                  className="w-full pl-9 pr-3 py-2.5 bg-cream-50 border-2 border-charcoal-900 font-mono text-sm outline-none focus:bg-white text-charcoal-900"
                />
                <Mail className="w-4 h-4 text-charcoal-500 absolute left-3 top-3.5" />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="font-mono text-xs uppercase tracking-wider font-bold text-charcoal-800">
                  Password:
                </label>
                <Link to="/forgot-password" className="font-mono text-[11px] text-coral-600 hover:underline">
                  Forgot?
                </Link>
              </div>
              <div className="relative">
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-9 pr-3 py-2.5 bg-cream-50 border-2 border-charcoal-900 font-mono text-sm outline-none focus:bg-white text-charcoal-900"
                />
                <Lock className="w-4 h-4 text-charcoal-500 absolute left-3 top-3.5" />
              </div>
            </div>

            <Button type="submit" variant="primary" size="lg" className="w-full">
              Log In to SkillSwap ⚡
            </Button>
          </form>

          {/* Social OAuth placeholder */}
          <div className="pt-3 border-t-2 border-cream-200">
            <button
              type="button"
              onClick={() => handleQuickDemo("user-aryan-1")}
              className="w-full py-2.5 bg-cream-100 border-2 border-charcoal-900 font-mono text-xs font-bold text-charcoal-800 hover:bg-cream-200 flex items-center justify-center gap-2 shadow-editorial-sm"
            >
              <span>🎓</span> Continue with Institute SSO / Google
            </button>
          </div>
        </div>

        {/* Register link */}
        <div className="text-center font-mono text-xs text-charcoal-700">
          Don't have an account yet?{' '}
          <Link to="/register" className="font-bold text-coral-600 hover:underline">
            Register for Campus Access →
          </Link>
        </div>
      </div>

      {/* Footer minimal info */}
      <div className="text-center font-mono text-[11px] text-charcoal-500 pt-4">
        Protected by College Institutional SSO & JWT Authentication
      </div>
    </div>
  );
};

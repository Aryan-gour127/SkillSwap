import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { SkillSwapLogo, Starburst, Squiggle, ComicBadge } from '../common/GraphicAccents';
import { Heart } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const Footer = () => {
  const { showToast } = useApp();
  const [dispatchEmail, setDispatchEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!dispatchEmail.trim()) {
      showToast('Enter your college email to subscribe.', 'info');
      return;
    }
    showToast(`Subscribed ${dispatchEmail.trim()} to SkillSwap Campus Dispatch!`);
    setDispatchEmail('');
  };

  return (
    <footer className="bg-cream-200 border-t-2 border-charcoal-900 text-charcoal-900 pt-12 pb-24 lg:pb-12 relative overflow-hidden select-none">
      {/* Decorative vector background icons */}
      <Starburst className="absolute -top-6 -right-6 w-24 h-24 text-sun-400 opacity-30 pointer-events-none" points={16} />
      <Squiggle className="absolute bottom-10 left-4 w-32 h-12 text-coral-500 opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b-2 border-charcoal-900">
          {/* Brand Manifesto Column */}
          <div className="md:col-span-5 space-y-4">
            <SkillSwapLogo size="lg" />
            <p className="font-serif italic text-lg text-charcoal-800 leading-snug pt-2">
              "Your skill is someone's next opportunity. Turn what you know into what you need."
            </p>
            <p className="font-sans text-xs text-charcoal-600 max-w-sm">
              The AI-powered peer economy where students exchange skills, teach for credits, offer paid gigs, and build an immutable digital Skill Passport.
            </p>
            <div className="pt-2 flex items-center gap-3">
              <ComicBadge text="STARTUP DEMO" bg="bg-sun-400" />
              <span className="font-mono text-xs text-charcoal-600">Built for student innovators</span>
            </div>
          </div>

          {/* Quick Platform Links */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="font-mono text-xs uppercase tracking-widest font-extrabold text-charcoal-900">
              Platform
            </h4>
            <ul className="space-y-2 font-display text-sm font-semibold">
              <li><Link to="/discover" className="hover:text-coral-600 transition-colors">Skill Marketplace</Link></li>
              <li><Link to="/matches" className="hover:text-coral-600 transition-colors">AI Match Engine</Link></li>
              <li><Link to="/exchanges" className="hover:text-coral-600 transition-colors">Exchanges</Link></li>
              <li><Link to="/community" className="hover:text-coral-600 transition-colors">Skill Circles</Link></li>
              <li><Link to="/services" className="hover:text-coral-600 transition-colors">Paid Services</Link></li>
            </ul>
          </div>

          {/* Verification & SaaS */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="font-mono text-xs uppercase tracking-widest font-extrabold text-charcoal-900">
              Credentials
            </h4>
            <ul className="space-y-2 font-display text-sm font-semibold">
              <li><Link to="/passport" className="hover:text-coral-600 transition-colors">Digital Passport</Link></li>
              <li><Link to="/credits" className="hover:text-coral-600 transition-colors">Credit Wallet</Link></li>
              <li><Link to="/college" className="hover:text-coral-600 transition-colors">College SaaS Portal</Link></li>
              <li><Link to="/admin" className="hover:text-coral-600 transition-colors">Admin Dashboard</Link></li>
            </ul>
          </div>

          {/* Campus Newsletter Card */}
          <div className="md:col-span-3 space-y-3">
            <div className="border-2 border-charcoal-900 bg-white p-4 shadow-editorial-sm">
              <h5 className="font-display font-bold text-sm text-charcoal-900">Campus Skill Dispatch</h5>
              <p className="text-xs text-charcoal-600 mt-1 font-sans">
                Get weekly updates on trending skills, high-demand swaps, and campus hackathons.
              </p>
              <form onSubmit={handleSubscribe} className="mt-3 flex gap-1">
                <input
                  type="email"
                  aria-label="College email for Campus Skill Dispatch"
                  value={dispatchEmail}
                  onChange={(e) => setDispatchEmail(e.target.value)}
                  placeholder="college@edu.in"
                  className="w-full px-2 py-1 text-xs border border-charcoal-900 font-mono outline-none focus:bg-cream-50"
                />
                <button
                  type="submit"
                  className="px-3 py-1 bg-coral-500 text-white font-mono text-xs font-bold border border-charcoal-900 hover:bg-coral-600"
                >
                  Join
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-charcoal-600">
          <p>© 2026 SkillSwap Platform. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link to="/college" className="hover:text-charcoal-900 underline">For Universities</Link>
            <Link to="/settings" className="hover:text-charcoal-900 underline">Privacy & Terms</Link>
            <span className="flex items-center gap-1 text-charcoal-800">
              Made with <Heart className="w-3 h-3 text-coral-500 fill-coral-500" /> for students
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

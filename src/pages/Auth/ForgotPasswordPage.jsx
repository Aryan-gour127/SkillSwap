import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowLeft, CheckCircle } from 'lucide-react';
import { Button } from '../../components/common/Button';
import { SkillSwapLogo } from '../../components/common/GraphicAccents';
import { useApp } from '../../context/AppContext';

export const ForgotPasswordPage = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const { showToast } = useApp();

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    showToast("Password reset link sent to your college email!");
  };

  return (
    <div className="min-h-screen bg-cream-100 flex flex-col justify-between py-12 px-4 select-none">
      <div className="max-w-md w-full mx-auto space-y-6">
        <div className="text-center">
          <Link to="/" className="inline-block">
            <SkillSwapLogo size="lg" />
          </Link>
          <h2 className="font-display font-black text-2xl text-charcoal-900 mt-4">
            Reset Password
          </h2>
          <p className="font-mono text-xs text-charcoal-600 mt-1">
            Enter your registered college email to receive reset instructions
          </p>
        </div>

        <div className="border-3 border-charcoal-900 bg-white p-6 sm:p-8 shadow-editorial-lg">
          {submitted ? (
            <div className="text-center space-y-4 py-4">
              <div className="inline-flex p-3 bg-emerald-100 border border-emerald-300 rounded-full text-emerald-800">
                <CheckCircle className="w-8 h-8" />
              </div>
              <h3 className="font-display font-bold text-lg text-charcoal-900">Check your inbox</h3>
              <p className="font-sans text-xs text-charcoal-600">
                We've sent a magic recovery link to <span className="font-mono font-bold text-charcoal-900">{email}</span>.
              </p>
              <div className="pt-4">
                <Link to="/login">
                  <Button variant="secondary" size="md" className="w-full">
                    Return to Login
                  </Button>
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block font-mono text-xs uppercase font-bold text-charcoal-800 mb-1">
                  College Email:
                </label>
                <div className="relative">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@college.ac.in"
                    className="w-full pl-9 pr-3 py-2.5 bg-cream-50 border-2 border-charcoal-900 font-mono text-sm outline-none focus:bg-white text-charcoal-900"
                  />
                  <Mail className="w-4 h-4 text-charcoal-500 absolute left-3 top-3.5" />
                </div>
              </div>

              <Button type="submit" variant="primary" size="lg" className="w-full">
                Send Reset Link →
              </Button>
            </form>
          )}
        </div>

        <div className="text-center font-mono text-xs text-charcoal-700">
          <Link to="/login" className="inline-flex items-center gap-1 font-bold text-charcoal-900 hover:text-coral-600">
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Log In
          </Link>
        </div>
      </div>

      <div className="text-center font-mono text-[11px] text-charcoal-500">
        SkillSwap Security Gateway
      </div>
    </div>
  );
};

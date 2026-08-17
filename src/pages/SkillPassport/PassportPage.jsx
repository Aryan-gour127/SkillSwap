import React from 'react';
import { Download, Printer, ShieldCheck, CheckCircle2, Award, QrCode, Sparkles, Clock, BookOpen, Share2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Button } from '../../components/common/Button';
import { ProgressBar } from '../../components/common/FeedbackComponents';
import { Starburst, ComicBadge, SkillSwapLogo } from '../../components/common/GraphicAccents';

export const PassportPage = () => {
  const { currentUser, showToast } = useApp();

  const handlePrint = () => {
    window.print();
  };

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    showToast("Verifiable Skill Passport link copied to clipboard!");
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 select-none">
      {/* Top Action Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 no-print border-b-2 border-charcoal-900 pb-4">
        <div>
          <span className="font-mono text-xs uppercase font-extrabold text-coral-600 bg-coral-50 px-2 py-0.5 border border-coral-200">
            Immutable Campus Credential
          </span>
          <h1 className="font-display font-black text-3xl text-charcoal-900 mt-1">
            Digital Skill Passport
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="secondary" size="md" onClick={handleShare} icon={Share2}>
            Share Link
          </Button>
          <Button variant="primary" size="md" onClick={handlePrint} icon={Printer}>
            Print / PDF Export 📄
          </Button>
        </div>
      </div>

      {/* Official Skill Passport Document Box (Printable) */}
      <div className="passport-print-container border-4 border-charcoal-900 bg-white p-6 sm:p-10 shadow-editorial-lg space-y-8 relative overflow-hidden">
        {/* Decorative corner watermarks */}
        <Starburst className="absolute -top-10 -right-10 w-36 h-36 text-sun-400 opacity-20 pointer-events-none" points={18} />

        {/* Passport Header */}
        <div className="border-b-3 border-charcoal-900 pb-6 flex flex-col sm:flex-row justify-between sm:items-center gap-6">
          <div className="flex items-center gap-4">
            <SkillSwapLogo size="lg" />
            <div className="border-l-2 border-charcoal-900 pl-4">
              <span className="font-mono text-[10px] uppercase tracking-widest font-extrabold text-coral-600 block">
                OFFICIAL DIGITAL CREDENTIAL
              </span>
              <h2 className="font-display font-black text-2xl text-charcoal-900 tracking-tight">
                SKILL PASSPORT
              </h2>
            </div>
          </div>

          <div className="text-left sm:text-right font-mono text-xs text-charcoal-700">
            <div className="font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 border border-emerald-400 inline-block mb-1">
              ✓ PEER-VERIFIED STATUS
            </div>
            <div>PASSPORT ID: #SS-{currentUser.id.toUpperCase()}</div>
            <div className="text-[10px] text-charcoal-500">Issued: Fall 2026 · Valid Worldwide</div>
          </div>
        </div>

        {/* Student Profile Card in Passport */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center bg-cream-100 p-6 border-2 border-charcoal-900">
          <div className="md:col-span-3 flex justify-center md:justify-start">
            <div className="relative">
              <img
                src={currentUser.avatar}
                alt={currentUser.name}
                className="w-28 h-28 object-cover border-3 border-charcoal-900 shadow-editorial-sm"
              />
              <div className="absolute -bottom-2 -right-2 bg-sun-400 border border-charcoal-900 font-mono text-[9px] font-black px-1.5 py-0.5 shadow-editorial-sm">
                LEVEL 4
              </div>
            </div>
          </div>

          <div className="md:col-span-6 space-y-1 text-center md:text-left">
            <h3 className="font-display font-black text-2xl text-charcoal-900">{currentUser.name}</h3>
            <p className="font-mono text-xs font-bold text-charcoal-700">{currentUser.college}</p>
            <p className="font-mono text-xs text-charcoal-600">{currentUser.department} ({currentUser.year})</p>
            <div className="pt-2 font-mono text-xs text-emerald-800 font-bold flex items-center justify-center md:justify-start gap-1">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              Consensus Rating: ★ {currentUser.reputation} / 5.0
            </div>
          </div>

          {/* QR Code Validation */}
          <div className="md:col-span-3 flex flex-col items-center justify-center border-2 border-dashed border-charcoal-900 bg-white p-3">
            <div className="w-16 h-16 bg-cream-200 border border-charcoal-900 flex items-center justify-center font-mono text-xs text-charcoal-800">
              <QrCode className="w-12 h-12 text-charcoal-900" />
            </div>
            <span className="font-mono text-[9px] font-bold text-charcoal-600 mt-1 uppercase tracking-tighter">
              Scan to Verify
            </span>
          </div>
        </div>

        {/* 4 Stat Indicators */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-xs text-center">
          <div className="p-3 bg-white border-2 border-charcoal-900 shadow-editorial-sm">
            <div className="text-xl font-black text-charcoal-900">{currentUser.completedExchanges}</div>
            <div className="text-[10px] text-charcoal-600">Completed Swaps</div>
          </div>
          <div className="p-3 bg-white border-2 border-charcoal-900 shadow-editorial-sm">
            <div className="text-xl font-black text-emerald-700">{currentUser.teachingHours} Hours</div>
            <div className="text-[10px] text-charcoal-600">Verified Teaching</div>
          </div>
          <div className="p-3 bg-white border-2 border-charcoal-900 shadow-editorial-sm">
            <div className="text-xl font-black text-coral-600">{currentUser.learningHours} Hours</div>
            <div className="text-[10px] text-charcoal-600">Verified Learning</div>
          </div>
          <div className="p-3 bg-white border-2 border-charcoal-900 shadow-editorial-sm">
            <div className="text-xl font-black text-sun-600">{currentUser.credits} CR</div>
            <div className="text-[10px] text-charcoal-600">Credits Balance</div>
          </div>
        </div>

        {/* Skill Matrix */}
        <div className="space-y-4">
          <div className="flex justify-between items-center border-b-2 border-charcoal-900 pb-2">
            <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-charcoal-900">
              Verified Skill Matrix & Competency Scores
            </h4>
            <span className="font-mono text-[10px] text-charcoal-500">Updated today</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {currentUser.skillsOffered.map((skill) => (
              <div key={skill.id} className="p-3.5 bg-cream-50 border-2 border-charcoal-900 space-y-2">
                <div className="flex justify-between items-center font-mono text-xs">
                  <span className="font-bold text-charcoal-900">{skill.name}</span>
                  <span className="font-bold text-coral-600">{skill.percentage}% ({skill.level})</span>
                </div>
                <ProgressBar value={skill.percentage} showPercentage={false} color="bg-coral-500" />
                <div className="flex justify-between items-center text-[10px] font-mono text-charcoal-600">
                  <span>{skill.category}</span>
                  <span className="font-bold text-emerald-800">✓ {skill.endorsements || 16} Peer Endorsements</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Verification Levels Explainer */}
        <div className="p-5 bg-sun-50 border-2 border-charcoal-900 space-y-3 font-mono text-xs">
          <h5 className="font-bold text-charcoal-900 uppercase">Skill Verification Progression:</h5>
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-2 text-center text-[11px]">
            <div className="p-2 bg-white border border-charcoal-400">
              <div className="font-bold text-charcoal-600">1. Novice</div>
              <div className="text-[9px] text-charcoal-500">Self Declared</div>
            </div>
            <div className="p-2 bg-white border border-charcoal-400">
              <div className="font-bold text-charcoal-700">2. Learner</div>
              <div className="text-[9px] text-charcoal-500">Active Study</div>
            </div>
            <div className="p-2 bg-white border border-charcoal-400">
              <div className="font-bold text-charcoal-800">3. Contributor</div>
              <div className="text-[9px] text-charcoal-500">3+ Exchanges</div>
            </div>
            <div className="p-2 bg-coral-500 text-white border border-charcoal-900 font-bold">
              <div>4. Expert (Current)</div>
              <div className="text-[9px] text-cream-100">10+ Exchanges</div>
            </div>
            <div className="p-2 bg-white border border-charcoal-400">
              <div className="font-bold text-charcoal-900">5. Mentor</div>
              <div className="text-[9px] text-charcoal-500">50+ Hours</div>
            </div>
          </div>
        </div>

        {/* Passport Footer Seal */}
        <div className="pt-4 border-t-2 border-charcoal-900 flex flex-col sm:flex-row justify-between items-center gap-3 text-center sm:text-left font-mono text-[11px] text-charcoal-600">
          <div>
            Cryptographically signed by <strong>SkillSwap Node #8271</strong>
          </div>
          <div className="font-bold text-charcoal-900">
            Validated by {currentUser.college} Campus Authority
          </div>
        </div>
      </div>
    </div>
  );
};

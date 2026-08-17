import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Coins, Repeat, Award, ArrowRight, Clock, Plus, Flame, CheckCircle, ChevronRight, Zap } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Button } from '../../components/common/Button';
import { ProgressBar } from '../../components/common/FeedbackComponents';
import { MatchCard } from '../../components/cards/MatchCard';
import { ExchangeCard } from '../../components/cards/ExchangeCard';
import { Starburst, ComicBadge } from '../../components/common/GraphicAccents';
import { Modal } from '../../components/common/Modal';

export const DashboardPage = () => {
  const { currentUser, rankedMatches, exchanges, addOfferedSkill, addWantedSkill } = useApp();
  const [addSkillModal, setAddSkillModal] = useState(false);
  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillCategory, setNewSkillCategory] = useState('Technology');
  const [newSkillType, setNewSkillType] = useState('teach'); // teach | learn

  const activeExchanges = exchanges.filter(e => e.status === 'In Progress' || e.status === 'Scheduled' || e.status === 'Requested');
  const topMatches = rankedMatches.slice(0, 3);

  const handleAddSkill = (e) => {
    e.preventDefault();
    if (!newSkillName.trim()) return;

    if (newSkillType === 'teach') {
      addOfferedSkill({
        name: newSkillName,
        category: newSkillCategory,
        percentage: 80,
        level: 'Contributor'
      });
    } else {
      addWantedSkill({
        name: newSkillName,
        category: newSkillCategory,
        targetLevel: 'Intermediate',
        goal: `Master ${newSkillName} for practical projects`
      });
    }
    setNewSkillName('');
    setAddSkillModal(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 select-none">
      {/* 1. Hero Greeting Banner with Editorial Frame */}
      <div className="border-3 border-charcoal-900 bg-white p-6 sm:p-8 shadow-editorial-lg relative overflow-hidden">
        <Starburst className="absolute -top-6 -right-6 w-24 h-24 text-coral-500 opacity-20 pointer-events-none" points={14} />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs uppercase font-extrabold text-coral-600 bg-coral-50 px-2 py-0.5 border border-coral-200">
                {currentUser.college}
              </span>
              <span className="font-mono text-xs text-charcoal-500">
                {currentUser.department} · {currentUser.year}
              </span>
            </div>

            <h1 className="font-display font-black text-3xl sm:text-4xl text-charcoal-900 leading-tight">
              Good morning, {currentUser.name.split(' ')[0]}.
            </h1>

            <p className="font-sans text-sm text-charcoal-700 max-w-xl">
              Your next skill match might be closer than you think. <strong>{topMatches.length} high-compatibility peers</strong> are available on campus today.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link to="/matches">
              <Button variant="primary" size="md">
                View AI Matches (92%+) ⚡
              </Button>
            </Link>
            <button
              onClick={() => setAddSkillModal(true)}
              className="px-4 py-2.5 bg-cream-200 border-2 border-charcoal-900 font-display font-bold text-sm text-charcoal-900 shadow-editorial-sm hover:bg-cream-300 flex items-center gap-1.5 transition-all"
            >
              <Plus className="w-4 h-4" /> Add Skill
            </button>
          </div>
        </div>

        {/* 2. Key Metric Stat Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-6 pt-6 border-t-2 border-charcoal-900 font-mono">
          <div className="p-3.5 bg-sun-100 border-2 border-charcoal-900 shadow-editorial-sm">
            <div className="flex items-center justify-between text-xs text-charcoal-700 mb-1">
              <span>SKILL CREDITS</span>
              <Coins className="w-4 h-4 text-sun-600" />
            </div>
            <div className="text-2xl font-black text-charcoal-900">{currentUser.credits} CR</div>
            <div className="text-[10px] text-charcoal-600 mt-0.5">1 hr teaching = 10 CR</div>
          </div>

          <div className="p-3.5 bg-coral-50 border-2 border-charcoal-900 shadow-editorial-sm">
            <div className="flex items-center justify-between text-xs text-coral-800 mb-1">
              <span>ACTIVE EXCHANGES</span>
              <Repeat className="w-4 h-4 text-coral-600" />
            </div>
            <div className="text-2xl font-black text-charcoal-900">{activeExchanges.length}</div>
            <div className="text-[10px] text-coral-700 mt-0.5">Live sessions & requests</div>
          </div>

          <div className="p-3.5 bg-emerald-50 border-2 border-charcoal-900 shadow-editorial-sm">
            <div className="flex items-center justify-between text-xs text-emerald-800 mb-1">
              <span>TEACHING HOURS</span>
              <Clock className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="text-2xl font-black text-charcoal-900">{currentUser.teachingHours} hrs</div>
            <div className="text-[10px] text-emerald-700 mt-0.5">{currentUser.completedExchanges} total swaps</div>
          </div>

          <div className="p-3.5 bg-cream-200 border-2 border-charcoal-900 shadow-editorial-sm">
            <div className="flex items-center justify-between text-xs text-charcoal-800 mb-1">
              <span>REPUTATION</span>
              <Award className="w-4 h-4 text-coral-500" />
            </div>
            <div className="text-2xl font-black text-charcoal-900">{currentUser.reputation} / 5.0</div>
            <div className="text-[10px] text-emerald-800 font-bold mt-0.5">★ Top 5% on Campus</div>
          </div>
        </div>
      </div>

      {/* 3. Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column (8 cols): Top AI Matches & Active Exchanges */}
        <div className="lg:col-span-8 space-y-8">
          {/* AI Matches Section */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="font-mono text-xs uppercase font-extrabold text-coral-600 bg-coral-50 px-2 py-0.5 border border-coral-200">
                  Semantic Discovery
                </span>
                <h2 className="font-display font-black text-2xl text-charcoal-900 mt-1">
                  AI Matches For You
                </h2>
              </div>
              <Link to="/matches" className="font-mono text-xs font-bold text-coral-600 hover:underline flex items-center gap-1">
                Explore all {rankedMatches.length} matches <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="space-y-4">
              {topMatches.map((match) => (
                <MatchCard key={match.user.id} match={match} />
              ))}
            </div>
          </div>

          {/* Active Exchanges Section */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="font-mono text-xs uppercase font-extrabold text-sun-700 bg-sun-100 px-2 py-0.5 border border-sun-300">
                  Scheduled & In Progress
                </span>
                <h2 className="font-display font-black text-2xl text-charcoal-900 mt-1">
                  Your Active Exchanges
                </h2>
              </div>
              <Link to="/exchanges" className="font-mono text-xs font-bold text-coral-600 hover:underline flex items-center gap-1">
                Manage all <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {activeExchanges.length === 0 ? (
              <div className="p-8 text-center border-2 border-dashed border-charcoal-400 bg-white font-mono text-xs text-charcoal-500">
                No active exchanges right now. Propose an exchange with an AI match above!
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {activeExchanges.slice(0, 2).map((exch) => (
                  <ExchangeCard key={exch.id} exchange={exch} />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Column (4 cols): Your Skills Matrix & Campus Pulse */}
        <div className="lg:col-span-4 space-y-6">
          {/* Your Skills Portfolio Card */}
          <div className="border-3 border-charcoal-900 bg-white p-5 shadow-editorial space-y-4">
            <div className="flex items-center justify-between border-b-2 border-charcoal-900 pb-3">
              <div>
                <h3 className="font-display font-black text-lg text-charcoal-900">Your Skills (Teaching)</h3>
                <p className="font-mono text-[11px] text-charcoal-500">Verified for student swaps</p>
              </div>
              <Link to="/passport" className="font-mono text-xs text-coral-600 hover:underline font-bold">
                Passport →
              </Link>
            </div>

            <div className="space-y-3.5">
              {currentUser.skillsOffered.map((skill) => (
                <div key={skill.id} className="space-y-1">
                  <div className="flex justify-between items-center text-xs font-mono">
                    <span className="font-bold text-charcoal-900">{skill.name}</span>
                    <span className="text-coral-600 font-bold">{skill.percentage}% ({skill.level})</span>
                  </div>
                  <ProgressBar value={skill.percentage} showPercentage={false} color="bg-coral-500" />
                </div>
              ))}
            </div>

            <button
              onClick={() => {
                setNewSkillType('teach');
                setAddSkillModal(true);
              }}
              className="w-full py-2 bg-cream-100 border border-charcoal-900 font-mono text-xs font-bold text-charcoal-800 hover:bg-cream-200 flex items-center justify-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" /> Add Skill to Teach
            </button>
          </div>

          {/* Skills You Want Card */}
          <div className="border-3 border-charcoal-900 bg-white p-5 shadow-editorial space-y-4">
            <div className="flex items-center justify-between border-b-2 border-charcoal-900 pb-3">
              <div>
                <h3 className="font-display font-black text-lg text-charcoal-900">Skills You Want</h3>
                <p className="font-mono text-[11px] text-charcoal-500">Active learning objectives</p>
              </div>
            </div>

            <div className="space-y-2.5">
              {currentUser.skillsWanted.map((skill) => (
                <div key={skill.id} className="p-2.5 bg-cream-50 border border-charcoal-900 space-y-1">
                  <div className="flex justify-between items-center font-mono text-xs">
                    <span className="font-bold text-charcoal-900">{skill.name}</span>
                    <span className="bg-sun-300 px-1 text-[10px] font-bold border border-charcoal-900">{skill.targetLevel}</span>
                  </div>
                  <p className="font-sans text-[11px] text-charcoal-600 leading-tight">
                    {skill.goal}
                  </p>
                </div>
              ))}
            </div>

            <button
              onClick={() => {
                setNewSkillType('learn');
                setAddSkillModal(true);
              }}
              className="w-full py-2 bg-cream-100 border border-charcoal-900 font-mono text-xs font-bold text-charcoal-800 hover:bg-cream-200 flex items-center justify-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" /> Add Learning Goal
            </button>
          </div>

          {/* Campus Skill Demand Leaderboard */}
          <div className="border-3 border-charcoal-900 bg-sun-100 p-5 shadow-editorial space-y-3">
            <div className="flex items-center gap-2 font-mono text-xs font-bold text-charcoal-900">
              <Flame className="w-4 h-4 text-coral-600" />
              <span>TRENDING ON CAMPUS</span>
            </div>
            <p className="font-sans text-xs text-charcoal-700">
              High-demand skills with low teacher supply. Teach these to earn bonus credits!
            </p>
            <div className="space-y-1.5 font-mono text-xs">
              {[
                { name: "Blender 3D", demand: "High Demand", bonus: "+5 CR" },
                { name: "Three.js Shaders", demand: "Trending", bonus: "+5 CR" },
                { name: "Public Speaking", demand: "Skill Gap", bonus: "+10 CR" }
              ].map((item, idx) => (
                <div key={idx} className="p-2 bg-white border border-charcoal-900 flex justify-between items-center">
                  <span className="font-bold">{item.name}</span>
                  <span className="bg-coral-500 text-white text-[10px] font-bold px-1.5 py-0.2">
                    {item.bonus}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Add Skill Modal */}
      {addSkillModal && (
        <Modal
          isOpen={addSkillModal}
          onClose={() => setAddSkillModal(false)}
          title={newSkillType === 'teach' ? "Add Skill to Teach" : "Add Skill You Want to Learn"}
          subtitle="Updates your Skill Passport and recalculates AI compatibility across campus"
          maxWidth="max-w-md"
        >
          <form onSubmit={handleAddSkill} className="space-y-4">
            <div>
              <label className="block font-mono text-xs uppercase font-bold text-charcoal-800 mb-1">
                Type:
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setNewSkillType('teach')}
                  className={`py-2 font-mono text-xs font-bold border-2 ${
                    newSkillType === 'teach'
                      ? 'bg-coral-500 text-white border-charcoal-900 shadow-editorial-sm'
                      : 'bg-white text-charcoal-800 border-charcoal-400'
                  }`}
                >
                  I Can Teach
                </button>
                <button
                  type="button"
                  onClick={() => setNewSkillType('learn')}
                  className={`py-2 font-mono text-xs font-bold border-2 ${
                    newSkillType === 'learn'
                      ? 'bg-sun-400 text-charcoal-900 border-charcoal-900 shadow-editorial-sm'
                      : 'bg-white text-charcoal-800 border-charcoal-400'
                  }`}
                >
                  I Want to Learn
                </button>
              </div>
            </div>

            <div>
              <label className="block font-mono text-xs uppercase font-bold text-charcoal-800 mb-1">
                Skill Name:
              </label>
              <input
                type="text"
                required
                value={newSkillName}
                onChange={(e) => setNewSkillName(e.target.value)}
                placeholder="e.g. Next.js, SolidWorks, Guitar, Blender"
                className="w-full px-3 py-2 bg-cream-50 border-2 border-charcoal-900 font-sans text-sm outline-none focus:bg-white"
              />
            </div>

            <div>
              <label className="block font-mono text-xs uppercase font-bold text-charcoal-800 mb-1">
                Category:
              </label>
              <select
                value={newSkillCategory}
                onChange={(e) => setNewSkillCategory(e.target.value)}
                className="w-full px-3 py-2 bg-cream-50 border-2 border-charcoal-900 font-sans text-sm outline-none focus:bg-white"
              >
                <option>Technology</option>
                <option>Design</option>
                <option>Creative</option>
                <option>Engineering</option>
                <option>Business</option>
                <option>Music</option>
                <option>Career</option>
                <option>Marketing</option>
              </select>
            </div>

            <div className="pt-2 border-t-2 border-charcoal-900 flex justify-end gap-2">
              <Button variant="secondary" size="md" onClick={() => setAddSkillModal(false)}>
                Cancel
              </Button>
              <Button type="submit" variant="primary" size="md">
                Add & Recalculate Matches ⚡
              </Button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
};

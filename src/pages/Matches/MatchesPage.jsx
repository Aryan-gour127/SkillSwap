import React, { useState } from 'react';
import { Sparkles, ArrowRightLeft, Sliders, ShieldCheck, Zap, Info, Filter } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { MatchCard } from '../../components/cards/MatchCard';
import { Starburst, ComicBadge } from '../../components/common/GraphicAccents';
import { EmptyState } from '../../components/common/StateViews';

export const MatchesPage = () => {
  const { rankedMatches, currentUser } = useApp();
  const [filterType, setFilterType] = useState('all'); // all | two-way | high-score

  const filteredMatches = rankedMatches.filter(m => {
    if (filterType === 'two-way') return m.reciprocalMatch;
    if (filterType === 'high-score') return m.totalScore >= 85;
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 select-none">
      {/* 1. Header Banner */}
      <div className="border-3 border-charcoal-900 bg-cream-100 p-6 sm:p-8 shadow-editorial-lg relative overflow-hidden">
        <Starburst className="absolute top-4 right-8 w-24 h-24 text-coral-500 opacity-25 pointer-events-none" points={14} />

        <div className="max-w-3xl space-y-3 relative z-10">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs uppercase font-extrabold text-white bg-coral-500 px-2.5 py-0.5 border border-charcoal-900 shadow-editorial-sm flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> AI SEMANTIC ENGINE
            </span>
            <span className="font-mono text-xs text-charcoal-600">
              Personalized for {currentUser.name}
            </span>
          </div>

          <h1 className="font-display font-black text-3xl sm:text-4xl text-charcoal-900">
            Your AI-Powered Skill Matches
          </h1>

          <p className="font-sans text-sm text-charcoal-700 leading-relaxed">
            SkillSwap looks beyond keywords. It understands your learning goals, maps reciprocal knowledge synergies across campus, and calculates schedule compatibility.
          </p>
        </div>

        {/* 6-Factor Formula Explanation Box */}
        <div className="mt-6 pt-6 border-t-2 border-charcoal-900 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 text-center font-mono text-xs">
          <div className="p-2.5 bg-white border border-charcoal-900">
            <div className="font-bold text-coral-600">40%</div>
            <div className="text-[10px] text-charcoal-600">Skill Overlap</div>
          </div>
          <div className="p-2.5 bg-white border border-charcoal-900">
            <div className="font-bold text-sun-600">20%</div>
            <div className="text-[10px] text-charcoal-600">Goal Synergy</div>
          </div>
          <div className="p-2.5 bg-white border border-charcoal-900">
            <div className="font-bold text-emerald-700">15%</div>
            <div className="text-[10px] text-charcoal-600">Free Schedule</div>
          </div>
          <div className="p-2.5 bg-white border border-charcoal-900">
            <div className="font-bold text-charcoal-900">10%</div>
            <div className="text-[10px] text-charcoal-600">Experience Delta</div>
          </div>
          <div className="p-2.5 bg-white border border-charcoal-900">
            <div className="font-bold text-olive-600">10%</div>
            <div className="text-[10px] text-charcoal-600">Campus Proximity</div>
          </div>
          <div className="p-2.5 bg-white border border-charcoal-900">
            <div className="font-bold text-coral-700">5%</div>
            <div className="text-[10px] text-charcoal-600">Reputation Score</div>
          </div>
        </div>
      </div>

      {/* Filter Options */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b-2 border-charcoal-900 pb-4 font-mono text-xs">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter AI matches">
          <span className="font-bold text-charcoal-700">Filter By:</span>
          <button
            type="button"
            aria-pressed={filterType === 'all'}
            onClick={() => setFilterType('all')}
            className={`px-3 py-1.5 border-2 font-bold transition-all ${
              filterType === 'all'
                ? 'bg-charcoal-900 text-cream-50 border-charcoal-900 shadow-editorial-sm'
                : 'bg-white text-charcoal-800 border-charcoal-400'
            }`}
          >
            All Matches ({rankedMatches.length})
          </button>
          <button
            type="button"
            aria-pressed={filterType === 'two-way'}
            onClick={() => setFilterType('two-way')}
            className={`px-3 py-1.5 border-2 font-bold transition-all ${
              filterType === 'two-way'
                ? 'bg-coral-500 text-white border-charcoal-900 shadow-editorial-sm'
                : 'bg-white text-charcoal-800 border-charcoal-400'
            }`}
          >
            ↔ Perfect 2-Way Swaps
          </button>
          <button
            type="button"
            aria-pressed={filterType === 'high-score'}
            onClick={() => setFilterType('high-score')}
            className={`px-3 py-1.5 border-2 font-bold transition-all ${
              filterType === 'high-score'
                ? 'bg-sun-400 text-charcoal-900 border-charcoal-900 shadow-editorial-sm'
                : 'bg-white text-charcoal-800 border-charcoal-400'
            }`}
          >
            ★ 85%+ High Compatibility
          </button>
        </div>

        <span className="text-charcoal-600">
          Ranked in real-time based on your teaching & learning matrix
        </span>
      </div>

      {/* Matches List */}
      {filteredMatches.length === 0 ? (
        <EmptyState
          icon={Sparkles}
          title="No matches fit this filter yet."
          description="Try viewing all AI matches or adding more skills to your teaching/learning profile."
          actionLabel="Show All Matches"
          onAction={() => setFilterType('all')}
        />
      ) : (
        <div className="space-y-6">
          {filteredMatches.map((match) => (
            <MatchCard key={match.user.id} match={match} />
          ))}
        </div>
      )}
    </div>
  );
};

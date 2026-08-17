import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightLeft, Sparkles, CheckCircle, Clock, MapPin, Award, ChevronDown, ChevronUp } from 'lucide-react';
import { MatchScoreBadge, MatchBreakdownBar } from '../common/MatchScoreBadge';
import { Button } from '../common/Button';
import { Starburst, ComicBadge } from '../common/GraphicAccents';
import { NewExchangeModal } from '../exchange/NewExchangeModal';

export const MatchCard = ({ match, onPropose = null }) => {
  const { user, totalScore, breakdown, reciprocalMatch, directSkillsWeCanLearn, directSkillsWeCanTeach, reasonSummary } = match;
  const [expanded, setExpanded] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <div className="border-2 border-charcoal-900 bg-white shadow-editorial transition-all hover:-translate-y-1 hover:shadow-editorial-lg relative group overflow-hidden">
        {/* Top Header Strip */}
        <div className="border-b-2 border-charcoal-900 bg-cream-200 px-4 py-2 flex items-center justify-between font-mono text-xs">
          <div className="flex items-center gap-2">
            {reciprocalMatch ? (
              <span className="bg-coral-500 text-white font-extrabold px-2 py-0.5 border border-charcoal-900 flex items-center gap-1 shadow-editorial-sm">
                <ArrowRightLeft className="w-3 h-3" /> PERFECT 2-WAY MATCH
              </span>
            ) : (
              <span className="bg-sun-400 text-charcoal-900 font-bold px-2 py-0.5 border border-charcoal-900 flex items-center gap-1">
                <Sparkles className="w-3 h-3" /> HIGH COMPATIBILITY
              </span>
            )}
          </div>
          <span className="text-charcoal-600 font-bold hidden sm:inline">
            {user.college}
          </span>
        </div>

        {/* Card Body */}
        <div className="p-5">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-cream-300">
            {/* User Profile Info with Geometric Frame */}
            <div className="flex items-center gap-3.5">
              <div className="relative">
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-14 h-14 object-cover border-2 border-charcoal-900 shadow-editorial-sm"
                />
                {user.verificationStatus === "verified" && (
                  <span className="absolute -bottom-1 -right-1 bg-emerald-500 text-white p-0.5 rounded-full border border-charcoal-900" title="Verified Member">
                    <CheckCircle className="w-3 h-3" />
                  </span>
                )}
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <Link
                    to={`/profile/${user.username}`}
                    className="font-display font-black text-lg text-charcoal-900 hover:text-coral-600 transition-colors"
                  >
                    {user.name}
                  </Link>
                  <span className="font-mono text-xs bg-cream-200 px-1.5 py-0.2 border border-charcoal-400 font-bold">
                    ★ {user.reputation}
                  </span>
                </div>
                <p className="font-mono text-xs text-charcoal-600">{user.department} · {user.year}</p>
                <div className="flex items-center gap-2 mt-1 text-[11px] font-mono text-charcoal-500">
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {user.teachingHours}h taught</span>
                  <span>•</span>
                  <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {user.location}</span>
                </div>
              </div>
            </div>

            {/* AI Score Badge */}
            <div className="flex-shrink-0 self-end sm:self-center">
              <MatchScoreBadge score={totalScore} size="md" />
            </div>
          </div>

          {/* Mutual Exchange Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-4 bg-cream-100 p-3.5 border border-charcoal-900">
            {/* They Teach (What you can learn) */}
            <div>
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-800 bg-emerald-100 px-1.5 py-0.5 border border-emerald-300 inline-block mb-1.5">
                They Teach (You Want):
              </span>
              <div className="flex flex-wrap gap-1.5">
                {user.skillsOffered.map(skill => (
                  <span
                    key={skill.id}
                    className={`font-mono text-xs px-2 py-0.5 border ${
                      directSkillsWeCanLearn.some(s => s.offeredSkill === skill.name)
                        ? 'bg-emerald-500 text-white font-bold border-charcoal-900 shadow-editorial-sm'
                        : 'bg-white text-charcoal-800 border-charcoal-400'
                    }`}
                  >
                    {skill.name} <span className="opacity-80 text-[10px]">({skill.percentage}%)</span>
                  </span>
                ))}
              </div>
            </div>

            {/* They Want (What you can teach) */}
            <div>
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-coral-800 bg-coral-100 px-1.5 py-0.5 border border-coral-300 inline-block mb-1.5">
                They Want to Learn:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {user.skillsWanted.map(skill => (
                  <span
                    key={skill.id}
                    className={`font-mono text-xs px-2 py-0.5 border ${
                      directSkillsWeCanTeach.some(s => s.wantedSkill === skill.name)
                        ? 'bg-coral-500 text-white font-bold border-charcoal-900 shadow-editorial-sm'
                        : 'bg-white text-charcoal-800 border-charcoal-400'
                    }`}
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* AI Semantic Rationale */}
          <div className="text-xs text-charcoal-700 bg-white p-2.5 border border-charcoal-300 font-sans italic">
            <span className="font-mono font-bold not-italic text-charcoal-900">AI Analysis: </span>
            {reasonSummary}
          </div>

          {/* Expandable Breakdown Drawer */}
          {expanded && (
            <div className="mt-4 pt-3 border-t border-cream-300 space-y-2.5 animate-fade-in bg-cream-50 p-3 border border-charcoal-900">
              <h5 className="font-mono text-xs font-bold uppercase tracking-wider text-charcoal-900 mb-2">
                6-Factor Compatibility Breakdown
              </h5>
              <MatchBreakdownBar label="Skill Mutual Overlap (40%)" value={breakdown.skillCompatibility} max={40} color="bg-coral-500" />
              <MatchBreakdownBar label="Learning Goal Synergy (20%)" value={breakdown.goalCompatibility} max={20} color="bg-sun-500" />
              <MatchBreakdownBar label="Schedule & Availability (15%)" value={breakdown.availability} max={15} color="bg-emerald-500" />
              <MatchBreakdownBar label="Skill Level Adequacy (10%)" value={breakdown.experience} max={10} color="bg-charcoal-800" />
              <MatchBreakdownBar label="Campus / Location (10%)" value={breakdown.location} max={10} color="bg-olive-500" />
              <MatchBreakdownBar label="Reputation & Trust (5%)" value={breakdown.reputation} max={5} color="bg-coral-600" />
            </div>
          )}

          {/* Action Row */}
          <div className="mt-4 pt-3 border-t-2 border-charcoal-900 flex items-center justify-between gap-3">
            <button
              onClick={() => setExpanded(!expanded)}
              className="font-mono text-xs font-bold text-charcoal-700 hover:text-charcoal-900 flex items-center gap-1"
            >
              {expanded ? (
                <>Hide AI Breakdown <ChevronUp className="w-3.5 h-3.5" /></>
              ) : (
                <>View 6-Factor Score <ChevronDown className="w-3.5 h-3.5" /></>
              )}
            </button>

            <div className="flex items-center gap-2">
              <Link to={`/profile/${user.username}`}>
                <Button variant="secondary" size="sm">
                  Profile
                </Button>
              </Link>
              <Button
                variant="primary"
                size="sm"
                onClick={() => setModalOpen(true)}
              >
                Propose Exchange ⚡
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Propose Exchange Modal */}
      {modalOpen && (
        <NewExchangeModal
          targetUser={user}
          defaultSkillWanted={directSkillsWeCanLearn[0]?.offeredSkill || user.skillsOffered[0]?.name}
          defaultSkillOffered={directSkillsWeCanTeach[0]?.offeredSkill}
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
        />
      )}
    </>
  );
};

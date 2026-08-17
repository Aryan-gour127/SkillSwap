import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Users, BookOpen, Calendar, MessageSquare, ArrowRight, Check } from 'lucide-react';
import { Button } from '../common/Button';
import { useApp } from '../../context/AppContext';

export const CommunityCard = ({ community }) => {
  const { showToast } = useApp();
  const [joined, setJoined] = useState(false);

  const handleToggleJoin = () => {
    setJoined(!joined);
    showToast(
      !joined
        ? `Joined ${community.name}! Welcome to the circle.`
        : `Left ${community.name}.`,
      !joined ? 'success' : 'info'
    );
  };

  return (
    <div className="border-2 border-charcoal-900 bg-white shadow-editorial transition-all hover:-translate-y-1 hover:shadow-editorial-lg flex flex-col justify-between overflow-hidden">
      {/* Top Banner */}
      <div className={`h-4 ${community.bannerColor || 'bg-coral-500'} border-b-2 border-charcoal-900`} />

      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <div className="flex items-center justify-between gap-2 mb-2 font-mono text-xs text-charcoal-600">
            <span className="font-bold uppercase tracking-wider bg-cream-200 px-2 py-0.5 border border-charcoal-400">
              {community.category}
            </span>
            <span className="flex items-center gap-1 font-bold text-charcoal-900">
              <Users className="w-3.5 h-3.5 text-coral-500" /> {community.membersCount + (joined ? 1 : 0)} Members
            </span>
          </div>

          <h3 className="font-display font-black text-lg text-charcoal-900 leading-snug mb-2 hover:text-coral-600 transition-colors">
            <Link to={`/community/${community.id}`}>{community.name}</Link>
          </h3>

          <p className="text-xs text-charcoal-600 line-clamp-2 leading-relaxed mb-3">
            {community.description}
          </p>

          {/* Skill Focus Chips */}
          <div className="flex flex-wrap gap-1 mb-4">
            {community.skills.map((skill, idx) => (
              <span
                key={idx}
                className="font-mono text-[10px] px-2 py-0.5 bg-cream-100 border border-charcoal-900 text-charcoal-900 font-semibold"
              >
                {skill}
              </span>
            ))}
          </div>

          <div className="text-[11px] font-mono text-charcoal-500 bg-cream-50 p-2 border border-charcoal-300 flex items-center justify-between">
            <span>Lead: {community.moderator.split('(')[0]}</span>
            <span>{community.studyJamsCount} Study Jams / mo</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="pt-3 border-t-2 border-charcoal-900 flex items-center justify-between gap-2">
          <Link to={`/community/${community.id}`} className="flex-1">
            <Button variant="secondary" size="sm" className="w-full">
              Enter Circle <ArrowRight className="w-3 h-3 ml-1" />
            </Button>
          </Link>
          <Button
            variant={joined ? 'navy' : 'primary'}
            size="sm"
            className="flex-1"
            onClick={handleToggleJoin}
          >
            {joined ? (
              <>Joined <Check className="w-3 h-3 ml-1" /></>
            ) : (
              'Join Circle'
            )}
          </Button>
        </div>
      </div>
    </div>
  );
};

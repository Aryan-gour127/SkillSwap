import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, MapPin, Clock, ArrowRightLeft, Sparkles, CheckCircle2 } from 'lucide-react';
import { Button } from '../common/Button';
import { NewExchangeModal } from '../exchange/NewExchangeModal';

export const UserCard = ({ user }) => {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <div className="border-2 border-charcoal-900 bg-white shadow-editorial transition-all hover:-translate-y-1 hover:shadow-editorial-lg flex flex-col justify-between overflow-hidden">
        {/* Top bar with college */}
        <div className="border-b-2 border-charcoal-900 bg-cream-200 px-4 py-2 flex items-center justify-between font-mono text-xs">
          <span className="font-bold text-charcoal-800 truncate max-w-[200px]">
            {user.college}
          </span>
          <span className="bg-sun-400 text-charcoal-900 font-bold px-1.5 py-0.2 border border-charcoal-900 shadow-editorial-sm flex items-center gap-1">
            ★ {user.reputation}
          </span>
        </div>

        {/* Body */}
        <div className="p-5 flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3.5 mb-3">
              <div className="relative">
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-12 h-12 object-cover border-2 border-charcoal-900 shadow-editorial-sm"
                />
                {user.verificationStatus === "verified" && (
                  <span className="absolute -bottom-1 -right-1 bg-emerald-500 text-white p-0.5 rounded-full border border-charcoal-900" title="Verified Member">
                    <CheckCircle2 className="w-2.5 h-2.5" />
                  </span>
                )}
              </div>
              <div>
                <Link
                  to={`/profile/${user.username}`}
                  className="font-display font-bold text-base text-charcoal-900 hover:text-coral-600 transition-colors"
                >
                  {user.name}
                </Link>
                <p className="font-mono text-xs text-charcoal-500">{user.department} · {user.year}</p>
              </div>
            </div>

            <p className="text-xs text-charcoal-700 line-clamp-2 mb-3.5 font-sans leading-relaxed">
              {user.bio}
            </p>

            {/* Skills Offered Section */}
            <div className="mb-3">
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-charcoal-500 block mb-1">
                Can Teach:
              </span>
              <div className="flex flex-wrap gap-1">
                {user.skillsOffered.slice(0, 3).map(skill => (
                  <span
                    key={skill.id}
                    className="font-mono text-[11px] px-2 py-0.5 bg-cream-100 border border-charcoal-900 text-charcoal-900 font-semibold"
                  >
                    {skill.name} <span className="text-[9px] text-charcoal-500">({skill.percentage}%)</span>
                  </span>
                ))}
                {user.skillsOffered.length > 3 && (
                  <span className="font-mono text-[11px] px-1.5 py-0.5 bg-cream-200 border border-charcoal-400 text-charcoal-600">
                    +{user.skillsOffered.length - 3} more
                  </span>
                )}
              </div>
            </div>

            {/* Skills Wanted Section */}
            <div className="mb-4">
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-charcoal-500 block mb-1">
                Looking to Learn:
              </span>
              <div className="flex flex-wrap gap-1">
                {user.skillsWanted.slice(0, 2).map(skill => (
                  <span
                    key={skill.id}
                    className="font-mono text-[11px] px-2 py-0.5 bg-coral-50 border border-coral-300 text-coral-800 font-medium"
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Card Actions */}
          <div className="pt-3 border-t-2 border-charcoal-900 flex items-center justify-between gap-2">
            <Link to={`/profile/${user.username}`} className="flex-1">
              <Button variant="secondary" size="sm" className="w-full">
                Profile
              </Button>
            </Link>
            <Button
              variant="primary"
              size="sm"
              className="flex-1"
              aria-label={`Propose exchange with ${user.name}`}
              onClick={() => setModalOpen(true)}
            >
              Exchange ⚡
            </Button>
          </div>
        </div>
      </div>

      {modalOpen && (
        <NewExchangeModal
          targetUser={user}
          defaultSkillWanted={user.skillsOffered[0]?.name}
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
        />
      )}
    </>
  );
};

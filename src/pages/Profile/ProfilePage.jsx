import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShieldCheck, Star, Clock, MapPin, CheckCircle2, Award, BookOpen, Repeat, MessageSquare, ArrowRight, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Button } from '../../components/common/Button';
import { ProgressBar, RatingStars } from '../../components/common/FeedbackComponents';
import { Starburst, ComicBadge } from '../../components/common/GraphicAccents';
import { NewExchangeModal } from '../../components/exchange/NewExchangeModal';

export const ProfilePage = () => {
  const { username } = useParams();
  const { users, currentUser, exchanges } = useApp();
  const [activeTab, setActiveTab] = useState('skills'); // skills | exchanges | reviews | projects
  const [modalOpen, setModalOpen] = useState(false);

  // Find user by username or fallback to currentUser
  const profileUser = users.find(u => u.username === username) || (username === currentUser.username ? currentUser : users[1]);
  const isOwnProfile = profileUser.id === currentUser.id;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 select-none">
      {/* 1. Profile Header Strip */}
      <div className="border-3 border-charcoal-900 bg-white p-6 sm:p-8 shadow-editorial-lg relative overflow-hidden">
        <Starburst className="absolute top-4 right-8 w-24 h-24 text-sun-400 opacity-30 pointer-events-none" points={14} />

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative z-10">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
            <div className="relative">
              <img
                src={profileUser.avatar}
                alt={profileUser.name}
                className="w-24 h-24 sm:w-28 sm:h-28 object-cover border-3 border-charcoal-900 shadow-editorial"
              />
              {profileUser.verificationStatus === 'verified' && (
                <div className="absolute -bottom-2 -right-2 bg-emerald-500 text-white p-1 rounded-full border-2 border-charcoal-900 shadow-editorial-sm" title="Verified Campus Member">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
              )}
            </div>

            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-display font-black text-2xl sm:text-3xl text-charcoal-900">
                  {profileUser.name}
                </h1>
                <span className="bg-emerald-100 text-emerald-900 border border-emerald-400 font-mono text-xs font-bold px-2 py-0.5">
                  VERIFIED MENTOR
                </span>
              </div>

              <p className="font-mono text-xs sm:text-sm text-charcoal-700 font-semibold">
                {profileUser.college} · {profileUser.department} ({profileUser.year})
              </p>

              <div className="flex items-center gap-4 text-xs font-mono text-charcoal-600 pt-1">
                <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-coral-500" /> {profileUser.location}</span>
                <span>•</span>
                <span className="flex items-center gap-1 font-bold text-charcoal-900">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" /> {profileUser.reputation} / 5.0 Reputation
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
            {!isOwnProfile ? (
              <>
                <Button
                  variant="primary"
                  size="md"
                  className="flex-1 sm:flex-none"
                  onClick={() => setModalOpen(true)}
                >
                  Propose Exchange ⚡
                </Button>
                <Link to="/messages" className="flex-1 sm:flex-none">
                  <Button variant="secondary" size="md" className="w-full" icon={MessageSquare}>
                    Chat
                  </Button>
                </Link>
              </>
            ) : (
              <Link to="/passport">
                <Button variant="primary" size="md">
                  View Verified Skill Passport 📜
                </Button>
              </Link>
            )}
          </div>
        </div>

        {/* Bio */}
        <div className="mt-6 pt-6 border-t-2 border-charcoal-900">
          <p className="font-sans text-sm text-charcoal-800 max-w-3xl leading-relaxed">
            {profileUser.bio}
          </p>
        </div>

        {/* 4 Stats counters */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-6 border-t-2 border-charcoal-900 font-mono text-xs text-center">
          <div className="p-3 bg-cream-100 border border-charcoal-900">
            <div className="text-xl font-black text-charcoal-900">{profileUser.completedExchanges}</div>
            <div className="text-[10px] text-charcoal-600">Completed Swaps</div>
          </div>
          <div className="p-3 bg-cream-100 border border-charcoal-900">
            <div className="text-xl font-black text-charcoal-900">{profileUser.teachingHours} hrs</div>
            <div className="text-[10px] text-charcoal-600">Teaching Hours</div>
          </div>
          <div className="p-3 bg-cream-100 border border-charcoal-900">
            <div className="text-xl font-black text-charcoal-900">{profileUser.learningHours} hrs</div>
            <div className="text-[10px] text-charcoal-600">Learning Hours</div>
          </div>
          <div className="p-3 bg-sun-200 border border-charcoal-900">
            <div className="text-xl font-black text-charcoal-900">{profileUser.credits} CR</div>
            <div className="text-[10px] text-charcoal-800 font-bold">Skill Credits Balance</div>
          </div>
        </div>
      </div>

      {/* 2. Navigation Profile Tabs */}
      <div className="flex items-center gap-2 border-b-2 border-charcoal-900 pb-3 font-mono text-xs">
        {[
          { id: 'skills', label: 'Skills & Proficiency' },
          { id: 'reviews', label: 'Peer Reviews & Testimonials' },
          { id: 'projects', label: 'Verified Projects' }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 border-2 font-bold transition-all ${
              activeTab === tab.id
                ? 'bg-charcoal-900 text-cream-50 border-charcoal-900 shadow-editorial-sm'
                : 'bg-white text-charcoal-800 border-charcoal-400 hover:bg-cream-100'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab 1: Skills */}
      {activeTab === 'skills' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Skills Offered */}
          <div className="border-3 border-charcoal-900 bg-white p-6 shadow-editorial space-y-4">
            <div className="flex justify-between items-center border-b-2 border-charcoal-900 pb-3">
              <h3 className="font-display font-black text-lg text-charcoal-900">Skills He Can Teach</h3>
              <span className="font-mono text-xs bg-emerald-100 text-emerald-900 border border-emerald-300 px-2 py-0.5 font-bold">
                {profileUser.skillsOffered.length} Skills
              </span>
            </div>

            <div className="space-y-4">
              {profileUser.skillsOffered.map((skill) => (
                <div key={skill.id} className="p-3 bg-cream-50 border border-charcoal-900 space-y-2">
                  <div className="flex justify-between items-center font-mono text-xs">
                    <span className="font-bold text-charcoal-900">{skill.name}</span>
                    <span className="font-bold text-coral-600">{skill.percentage}% ({skill.level})</span>
                  </div>
                  <ProgressBar value={skill.percentage} showPercentage={false} color="bg-coral-500" />
                  <div className="flex justify-between items-center text-[10px] font-mono text-charcoal-500 pt-1">
                    <span>{skill.category}</span>
                    <span>✓ {skill.endorsements || 12} Peer Endorsements</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Skills Wanted */}
          <div className="border-3 border-charcoal-900 bg-white p-6 shadow-editorial space-y-4">
            <div className="flex justify-between items-center border-b-2 border-charcoal-900 pb-3">
              <h3 className="font-display font-black text-lg text-charcoal-900">Looking to Learn</h3>
              <span className="font-mono text-xs bg-coral-100 text-coral-900 border border-coral-300 px-2 py-0.5 font-bold">
                {profileUser.skillsWanted.length} Goals
              </span>
            </div>

            <div className="space-y-4">
              {profileUser.skillsWanted.map((skill) => (
                <div key={skill.id} className="p-3.5 bg-cream-50 border border-charcoal-900 space-y-1.5 font-mono text-xs">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-charcoal-900">{skill.name}</span>
                    <span className="bg-sun-300 px-1.5 py-0.2 border border-charcoal-900 text-[10px] font-bold">
                      {skill.targetLevel}
                    </span>
                  </div>
                  <p className="font-sans text-xs text-charcoal-600">
                    {skill.goal}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Reviews */}
      {activeTab === 'reviews' && (() => {
        const seededTestimonials = [
          { author: "Dev Patel", college: "St. Xavier's", rating: 5, date: "4 days ago", text: "Aryan explained Godot tilemaps and physics collisions with extreme clarity! Built my first mini game level in under an hour." },
          { author: "Riya Sen", college: "NID Ahmedabad", rating: 5, date: "1 week ago", text: "Super structured session on React 19 hooks and motion orchestration. Highly recommended peer mentor!" },
          { author: "Aarav Sharma", college: "DTU", rating: 5, date: "2 weeks ago", text: "Hands-on Python API setup. Solved CORS and JWT auth issues in 20 minutes." }
        ];
        const exchangeReviews = (exchanges || [])
          .filter(ex => ex.status === 'Completed' && ex.review && (isOwnProfile || ex.partnerId === profileUser.id))
          .map(ex => ({
            author: ex.partnerName,
            college: ex.partnerCollege,
            rating: ex.ratingReceived || ex.ratingGiven || 5,
            date: ex.scheduledDate || ex.createdAt || 'Recently',
            text: ex.review
          }));
        const seenTexts = new Set(exchangeReviews.map(r => r.text.trim().toLowerCase()));
        const combinedReviews = [
          ...exchangeReviews,
          ...seededTestimonials.filter(r => !seenTexts.has(r.text.trim().toLowerCase()))
        ];

        return (
          <div className="border-3 border-charcoal-900 bg-white p-6 shadow-editorial space-y-4">
            <h3 className="font-display font-black text-xl text-charcoal-900 border-b-2 border-charcoal-900 pb-3">
              Peer Reviews & Endorsements ({Math.max(profileUser.completedExchanges, combinedReviews.length)})
            </h3>

            <div className="space-y-4">
              {combinedReviews.map((rev, idx) => (
                <div key={`${rev.author}-${idx}`} className="p-4 bg-cream-50 border border-charcoal-900 space-y-2">
                  <div className="flex justify-between items-center font-mono text-xs">
                    <div>
                      <span className="font-bold text-charcoal-900">{rev.author}</span>
                      <span className="text-charcoal-500"> ({rev.college})</span>
                    </div>
                    <span className="text-amber-500 font-bold">★ {rev.rating}.0</span>
                  </div>
                  <p className="font-sans text-xs text-charcoal-700 italic">
                    "{rev.text}"
                  </p>
                  <div className="text-[10px] font-mono text-charcoal-400">{rev.date} · Verified Exchange</div>
                </div>
              ))}
            </div>
          </div>
        );
      })()}

      {/* Tab 3: Projects */}
      {activeTab === 'projects' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            { title: "Godot 2D Physics Engine Sandbox", tech: "Godot 4 · GDScript", desc: "Open-source physics puzzle demo with custom particle systems and tilemap procedural generation." },
            { title: "Campus SkillSwap Prototype", tech: "React 19 · Tailwind · Vite", desc: "Peer skill barter platform built for university hackathon competition." },
            { title: "FastAPI Async Data Pipeline", tech: "Python · FastAPI · PostgreSQL", desc: "High throughput telemetry scraper handling 1,000+ simulated campus events." }
          ].map((proj, idx) => (
            <div key={idx} className="border-2 border-charcoal-900 bg-white p-5 shadow-editorial space-y-2">
              <span className="font-mono text-[10px] font-bold text-coral-600 bg-coral-50 px-2 py-0.5 border border-coral-200 uppercase">
                {proj.tech}
              </span>
              <h4 className="font-display font-bold text-base text-charcoal-900">{proj.title}</h4>
              <p className="font-sans text-xs text-charcoal-600">{proj.desc}</p>
              <div className="pt-2 text-[11px] font-mono text-emerald-800 font-bold">
                ✓ Verified via GitHub Repo Link
              </div>
            </div>
          ))}
        </div>
      )}

      {modalOpen && (
        <NewExchangeModal
          targetUser={profileUser}
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
        />
      )}
    </div>
  );
};

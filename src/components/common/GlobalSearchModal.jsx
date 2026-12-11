import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, User, BookOpen, Users, Briefcase, ArrowRight, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const GlobalSearchModal = () => {
  const { globalSearchOpen, setGlobalSearchOpen, users, communities, services, skillsTaxonomy } = useApp();
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setGlobalSearchOpen(prev => !prev);
      }
      if (e.key === 'Escape' && globalSearchOpen) {
        setGlobalSearchOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [globalSearchOpen, setGlobalSearchOpen]);

  if (!globalSearchOpen) return null;

  const q = query.toLowerCase().trim();

  const matchingUsers = q
    ? users.filter(u =>
        u.name.toLowerCase().includes(q) ||
        u.college.toLowerCase().includes(q) ||
        u.skillsOffered.some(s => s.name.toLowerCase().includes(q))
      ).slice(0, 4)
    : [];

  const matchingSkills = q
    ? skillsTaxonomy.filter(s =>
        s.name.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q)
      ).slice(0, 4)
    : [];

  const matchingCircles = q
    ? communities.filter(c =>
        c.name.toLowerCase().includes(q) ||
        c.skills.some(s => s.toLowerCase().includes(q))
      ).slice(0, 3)
    : [];

  const matchingServices = q
    ? services.filter(s =>
        s.title.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q)
      ).slice(0, 3)
    : [];

  const hasResults = matchingUsers.length > 0 || matchingSkills.length > 0 || matchingCircles.length > 0 || matchingServices.length > 0;

  const handleSelect = (url) => {
    setGlobalSearchOpen(false);
    setQuery('');
    navigate(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 p-4 bg-charcoal-950/75 backdrop-blur-sm overscroll-contain"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          setGlobalSearchOpen(false);
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Global search"
        className="relative w-full max-w-2xl bg-cream-50 border-2 border-charcoal-900 shadow-editorial-lg overflow-hidden animate-fade-in"
      >
        {/* Header Search Input */}
        <div className="flex items-center px-4 py-3.5 border-b-2 border-charcoal-900 bg-white">
          <Search className="w-5 h-5 text-charcoal-600 mr-3 flex-shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search skills, students, circles, services, or topics (e.g. React, Blender, DTU)..."
            className="w-full bg-transparent border-none outline-none font-sans text-base text-charcoal-900 placeholder:text-charcoal-400"
          />
          {query && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => setQuery('')}
              className="p-1 hover:bg-cream-200 border border-transparent hover:border-charcoal-900 mr-2"
            >
              <X className="w-4 h-4 text-charcoal-600" />
            </button>
          )}
          <span className="hidden sm:inline-block px-1.5 py-0.5 font-mono text-[10px] font-bold border border-charcoal-400 text-charcoal-500 bg-cream-100">
            ESC
          </span>
        </div>

        {/* Results Area */}
        <div className="max-h-[60vh] overflow-y-auto p-4 space-y-4">
          {!query ? (
            <div className="py-8 text-center text-charcoal-500 font-mono text-xs">
              <p className="font-bold text-sm text-charcoal-800 mb-1">Explore the campus skill economy</p>
              <p>Type keywords like "Python", "UI/UX", "Three.js", "IIT Delhi", or "Portfolio Design"</p>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                {["React", "Blender", "Machine Learning", "Public Speaking", "CAD", "Figma"].map(tag => (
                  <button
                    key={tag}
                    onClick={() => setQuery(tag)}
                    className="px-2.5 py-1 text-xs border border-charcoal-900 bg-white font-mono hover:bg-coral-500 hover:text-white transition-colors"
                  >
                    #{tag}
                  </button>
                ))}
              </div>
            </div>
          ) : !hasResults ? (
            <div className="py-10 text-center text-charcoal-600 font-mono text-sm">
              <p className="font-bold text-charcoal-900">No direct results found for "{query}"</p>
              <p className="text-xs text-charcoal-500 mt-1">Try searching for broader categories or related skills</p>
            </div>
          ) : (
            <>
              {/* Users */}
              {matchingUsers.length > 0 && (
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-wider text-charcoal-500 font-bold mb-2 flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-coral-500" /> Students & Mentors
                  </div>
                  <div className="space-y-1.5">
                    {matchingUsers.map(user => (
                      <div
                        key={user.id}
                        onClick={() => handleSelect(`/profile/${user.username}`)}
                        className="flex items-center justify-between p-2.5 bg-white border border-charcoal-900 hover:bg-coral-50 cursor-pointer transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <img src={user.avatar} alt={user.name} className="w-8 h-8 rounded-full border border-charcoal-900 object-cover" />
                          <div>
                            <p className="font-display font-bold text-sm text-charcoal-900 leading-tight">{user.name}</p>
                            <p className="font-mono text-[11px] text-charcoal-500">{user.college} · {user.department}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs bg-cream-200 px-2 py-0.5 border border-charcoal-300">
                            ★ {user.reputation}
                          </span>
                          <ArrowRight className="w-4 h-4 text-charcoal-400" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Skills */}
              {matchingSkills.length > 0 && (
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-wider text-charcoal-500 font-bold mb-2 flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-sun-500" /> Skills Marketplace
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {matchingSkills.map(skill => (
                      <div
                        key={skill.id}
                        onClick={() => handleSelect(`/discover?skill=${encodeURIComponent(skill.name)}`)}
                        className="p-2.5 bg-white border border-charcoal-900 hover:bg-sun-50 cursor-pointer transition-colors flex justify-between items-center"
                      >
                        <div>
                          <p className="font-display font-bold text-sm text-charcoal-900">{skill.name}</p>
                          <p className="font-mono text-[10px] text-charcoal-500">{skill.category} · {skill.learnersCount} learners</p>
                        </div>
                        <span className="text-[10px] font-mono font-bold bg-cream-200 border border-charcoal-400 px-1.5 py-0.5">
                          {skill.demandIndex}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Communities */}
              {matchingCircles.length > 0 && (
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-wider text-charcoal-500 font-bold mb-2 flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-emerald-600" /> Skill Circles
                  </div>
                  <div className="space-y-1.5">
                    {matchingCircles.map(c => (
                      <div
                        key={c.id}
                        onClick={() => handleSelect(`/community/${c.id}`)}
                        className="p-2.5 bg-white border border-charcoal-900 hover:bg-emerald-50 cursor-pointer transition-colors flex justify-between items-center"
                      >
                        <div>
                          <p className="font-display font-bold text-sm text-charcoal-900">{c.name}</p>
                          <p className="font-mono text-[11px] text-charcoal-500">{c.membersCount} members · {c.moderator}</p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-charcoal-400" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Services */}
              {matchingServices.length > 0 && (
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-wider text-charcoal-500 font-bold mb-2 flex items-center gap-1.5">
                    <Briefcase className="w-3.5 h-3.5 text-coral-600" /> Student Services
                  </div>
                  <div className="space-y-1.5">
                    {matchingServices.map(s => (
                      <div
                        key={s.id}
                        onClick={() => handleSelect(`/services/${s.id}`)}
                        className="p-2.5 bg-white border border-charcoal-900 hover:bg-coral-50 cursor-pointer transition-colors flex justify-between items-center"
                      >
                        <div>
                          <p className="font-display font-bold text-sm text-charcoal-900 line-clamp-1">{s.title}</p>
                          <p className="font-mono text-[11px] text-charcoal-500">By {s.creatorName} · {s.creatorCollege}</p>
                        </div>
                        <span className="font-mono text-sm font-black text-coral-600">₹{s.price}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Footer info */}
        <div className="border-t-2 border-charcoal-900 bg-cream-200 px-4 py-2 flex items-center justify-between text-[11px] font-mono text-charcoal-600">
          <span>Press <kbd className="font-bold">ESC</kbd> to close</span>
          <span>AI-assisted search active</span>
        </div>
      </div>
    </div>
  );
};

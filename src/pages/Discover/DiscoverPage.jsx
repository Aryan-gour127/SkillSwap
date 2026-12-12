import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Filter, Compass, SlidersHorizontal, Sparkles, X, Check } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { UserCard } from '../../components/cards/UserCard';
import { ALL_SKILL_CATEGORIES } from '../../data/seedData';
import { Button } from '../../components/common/Button';
import { EmptyState } from '../../components/common/StateViews';
import { Starburst, ComicBadge } from '../../components/common/GraphicAccents';

export const DiscoverPage = () => {
  const { users, currentUser } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  const skillParam = searchParams.get('skill') || '';

  const [searchQuery, setSearchQuery] = useState(skillParam);
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [minRating, setMinRating] = useState(0);
  const [collegeFilter, setCollegeFilter] = useState('all');

  useEffect(() => {
    setSearchQuery(skillParam);
  }, [skillParam]);

  const filteredUsers = useMemo(() => {
    return users.filter(user => {
      // Don't show current user in discovery feed
      if (user.id === currentUser.id) return false;

      // Search keyword match
      const q = searchQuery.toLowerCase().trim();
      const matchesQuery = !q ||
        user.name.toLowerCase().includes(q) ||
        user.college.toLowerCase().includes(q) ||
        user.department.toLowerCase().includes(q) ||
        user.skillsOffered.some(s => s.name.toLowerCase().includes(q)) ||
        user.skillsWanted.some(s => s.name.toLowerCase().includes(q));

      if (!matchesQuery) return false;

      // Category filter
      if (selectedCategory !== 'All Categories') {
        const hasCategory = user.skillsOffered.some(s => s.category === selectedCategory) ||
                            user.skillsWanted.some(s => s.category === selectedCategory);
        if (!hasCategory) return false;
      }

      // Rating filter
      if (minRating > 0 && (user.reputation || 0) < minRating) {
        return false;
      }

      // College filter
      if (collegeFilter !== 'all' && !user.college.toLowerCase().includes(collegeFilter.toLowerCase())) {
        return false;
      }

      return true;
    });
  }, [users, currentUser, searchQuery, selectedCategory, minRating, collegeFilter]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 select-none">
      {/* Header Banner */}
      <div className="border-3 border-charcoal-900 bg-cream-200 p-6 sm:p-8 shadow-editorial-lg relative overflow-hidden">
        <Starburst className="absolute top-4 right-8 w-20 h-20 text-sun-400 opacity-30 pointer-events-none" points={16} />

        <div className="max-w-3xl space-y-2 relative z-10">
          <span className="font-mono text-xs uppercase font-extrabold text-coral-600 bg-white px-2 py-0.5 border border-charcoal-900 shadow-editorial-sm inline-block">
            Campus Marketplace
          </span>
          <h1 className="font-display font-black text-3xl sm:text-4xl text-charcoal-900">
            Find a skill. Find a person.
          </h1>
          <p className="font-sans text-sm text-charcoal-700">
            Browse verified peer teachers across 25+ colleges. Connect directly for reciprocal swaps, mentoring, or paid student services.
          </p>
        </div>

        {/* Global Filter Bar */}
        <div className="mt-6 pt-6 border-t-2 border-charcoal-900 grid grid-cols-1 md:grid-cols-12 gap-3">
          {/* Main Search */}
          <div className="md:col-span-6 relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by skill (React, Blender), student name, or topic..."
              className="w-full pl-10 pr-4 py-2.5 bg-white border-2 border-charcoal-900 font-mono text-xs shadow-editorial-sm outline-none focus:bg-cream-50 text-charcoal-900"
            />
            <Search className="w-4 h-4 text-charcoal-600 absolute left-3 top-3.5" />
            {searchQuery && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => {
                  setSearchQuery('');
                  if (skillParam) setSearchParams({});
                }}
                className="absolute right-3 top-3 text-xs font-mono font-bold text-charcoal-500"
              >
                ✕
              </button>
            )}
          </div>

          {/* Rating filter */}
          <div className="md:col-span-3">
            <select
              value={minRating}
              onChange={(e) => setMinRating(Number(e.target.value))}
              className="w-full px-3 py-2.5 bg-white border-2 border-charcoal-900 font-mono text-xs shadow-editorial-sm outline-none text-charcoal-900"
            >
              <option value="0">All Reputation Ratings</option>
              <option value="4.5">★ 4.5+ Verified Reputation</option>
              <option value="4.8">★ 4.8+ Top Mentor Rating</option>
            </select>
          </div>

          {/* Campus College Filter */}
          <div className="md:col-span-3">
            <select
              value={collegeFilter}
              onChange={(e) => setCollegeFilter(e.target.value)}
              className="w-full px-3 py-2.5 bg-white border-2 border-charcoal-900 font-mono text-xs shadow-editorial-sm outline-none text-charcoal-900"
            >
              <option value="all">All Campus Networks</option>
              <option value="IIT">IITs</option>
              <option value="DTU">DTU</option>
              <option value="NID">NID</option>
              <option value="BITS">BITS Pilani</option>
              <option value="SRCC">SRCC</option>
              <option value="Xavier">St. Xavier's</option>
            </select>
          </div>
        </div>
      </div>

      {/* Category Pills Scroller */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
        {ALL_SKILL_CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1.5 font-mono text-xs font-bold whitespace-nowrap border-2 transition-all flex-shrink-0 ${
              selectedCategory === cat
                ? 'bg-charcoal-900 text-cream-50 border-charcoal-900 shadow-editorial-sm'
                : 'bg-white text-charcoal-800 border-charcoal-400 hover:bg-cream-100'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Search results summary */}
      <div className="flex justify-between items-center font-mono text-xs text-charcoal-600 border-b border-charcoal-300 pb-3">
        <span>
          Showing <strong>{filteredUsers.length}</strong> peers ready to exchange
        </span>
        {(searchQuery || selectedCategory !== 'All Categories' || minRating > 0 || collegeFilter !== 'all') && (
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('All Categories');
              setMinRating(0);
              setCollegeFilter('all');
              if (skillParam) setSearchParams({});
            }}
            className="text-coral-600 hover:underline font-bold"
          >
            Reset Filters
          </button>
        )}
      </div>

      {/* User Grid */}
      {filteredUsers.length === 0 ? (
        <EmptyState
          title="No peers found matching your filter criteria."
          description="Try broadening your search query or switching categories."
          actionLabel="Reset Filters"
          onAction={() => {
            setSearchQuery('');
            setSelectedCategory('All Categories');
            setMinRating(0);
            setCollegeFilter('all');
            if (skillParam) setSearchParams({});
          }}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredUsers.map((user) => (
            <UserCard key={user.id} user={user} />
          ))}
        </div>
      )}
    </div>
  );
};

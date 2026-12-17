import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, Plus, Search, Filter, Sparkles, Star, Clock, ShieldCheck } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ServiceCard } from '../../components/cards/ServiceCard';
import { Button } from '../../components/common/Button';
import { Starburst, ComicBadge } from '../../components/common/GraphicAccents';

export const ServicesListPage = () => {
  const { services } = useApp();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['All', 'Design', 'Technology', 'Creative', 'Engineering', 'Business', 'Career'];

  const filteredServices = services.filter(s => {
    if (selectedCategory !== 'All' && s.category !== selectedCategory) return false;
    if (searchQuery && !s.title.toLowerCase().includes(searchQuery.toLowerCase()) && !s.description.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 select-none">
      {/* Header Banner */}
      <div className="border-3 border-charcoal-900 bg-white p-6 sm:p-8 shadow-editorial-lg flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden">
        <Starburst className="absolute -top-6 -right-6 w-24 h-24 text-coral-500 opacity-20 pointer-events-none" points={14} />

        <div className="space-y-2 relative z-10">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs uppercase font-extrabold text-coral-600 bg-coral-50 px-2 py-0.5 border border-coral-200">
              Student Freelance Economy
            </span>
            <span className="font-mono text-xs text-charcoal-600">
              Verified Student Providers
            </span>
          </div>

          <h1 className="font-display font-black text-3xl sm:text-4xl text-charcoal-900">
            Student Services Marketplace
          </h1>

          <p className="font-sans text-sm text-charcoal-700 max-w-xl">
            Hire talented campus peers for portfolio design, hackathon video reels, and custom tutoring sessions with student escrow protection.
          </p>
        </div>

        <div className="flex-shrink-0">
          <Link to="/services/create">
            <Button variant="primary" size="md" icon={Plus}>
              Offer a Paid Service ⚡
            </Button>
          </Link>
        </div>
      </div>

      {/* Search & Category Filter Row */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        {/* Search */}
        <div className="relative w-full sm:w-80">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search services (e.g. portfolio, video edit)..."
            className="w-full pl-9 pr-8 py-2 bg-white border-2 border-charcoal-900 font-mono text-xs outline-none focus:bg-cream-50"
          />
          <Search className="w-4 h-4 text-charcoal-500 absolute left-3 top-2.5" />
          {searchQuery && (
            <button
              type="button"
              aria-label="Clear service search"
              onClick={() => setSearchQuery('')}
              className="absolute right-2.5 top-2 text-xs font-mono font-bold text-charcoal-500 hover:text-charcoal-900"
            >
              ✕
            </button>
          )}
        </div>

        {/* Category tabs */}
        <div className="flex flex-wrap items-center gap-1.5 font-mono text-xs" role="group" aria-label="Filter services by category">
          {categories.map(cat => (
            <button
              key={cat}
              type="button"
              aria-pressed={selectedCategory === cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 border-2 font-bold transition-all ${
                selectedCategory === cat
                  ? 'bg-charcoal-900 text-cream-50 border-charcoal-900 shadow-editorial-sm'
                  : 'bg-white text-charcoal-800 border-charcoal-400 hover:bg-cream-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Services Grid */}
      {filteredServices.length === 0 ? (
        <div className="p-10 text-center border-2 border-dashed border-charcoal-400 bg-white font-mono space-y-3">
          <p className="text-sm font-bold text-charcoal-900">No student services match your current filters.</p>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => {
              setSelectedCategory('All');
              setSearchQuery('');
            }}
          >
            Reset Filters
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      )}
    </div>
  );
};

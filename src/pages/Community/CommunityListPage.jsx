import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Users, Sparkles, Plus, Search, Filter, MessageSquare, ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { CommunityCard } from '../../components/cards/CommunityCard';
import { Button } from '../../components/common/Button';
import { Modal } from '../../components/common/Modal';
import { Starburst, ComicBadge } from '../../components/common/GraphicAccents';

export const CommunityListPage = () => {
  const { communities, addCommunity } = useApp();
  const [search, setSearch] = useState('');
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [newCircleName, setNewCircleName] = useState('');
  const [newCircleCategory, setNewCircleCategory] = useState('Technology');
  const [newCircleDesc, setNewCircleDesc] = useState('');

  const filteredCommunities = communities.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.description.toLowerCase().includes(search.toLowerCase()) ||
    c.skills.some(s => s.toLowerCase().includes(search.toLowerCase()))
  );

  const handleCreateCircle = (e) => {
    e.preventDefault();
    if (!newCircleName.trim()) return;
    addCommunity({
      name: newCircleName.trim(),
      category: newCircleCategory,
      description: newCircleDesc.trim()
    });
    setNewCircleName('');
    setNewCircleDesc('');
    setCreateModalOpen(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 select-none">
      {/* Header */}
      <div className="border-3 border-charcoal-900 bg-white p-6 sm:p-8 shadow-editorial-lg flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden">
        <Starburst className="absolute -top-6 -right-6 w-24 h-24 text-coral-500 opacity-20 pointer-events-none" points={14} />

        <div className="space-y-2 relative z-10">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs uppercase font-extrabold text-coral-600 bg-coral-50 px-2 py-0.5 border border-coral-200">
              Campus Hubs
            </span>
            <span className="font-mono text-xs text-charcoal-600">
              {communities.length} Active Guilds
            </span>
          </div>

          <h1 className="font-display font-black text-3xl sm:text-4xl text-charcoal-900">
            Skill Circles & Guilds
          </h1>

          <p className="font-sans text-sm text-charcoal-700 max-w-xl">
            Join topic-focused campus communities. Share code repos, get peer design teardowns, and collaborate in weekly study jams.
          </p>
        </div>

        <div className="flex-shrink-0">
          <Button
            variant="primary"
            size="md"
            onClick={() => setCreateModalOpen(true)}
            icon={Plus}
          >
            Create New Circle ⚡
          </Button>
        </div>
      </div>

      {/* Search Bar */}
      <div className="relative max-w-md">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search circles by topic (e.g. Three.js, Figma, ML)..."
          className="w-full pl-10 pr-4 py-2.5 bg-white border-2 border-charcoal-900 font-mono text-xs shadow-editorial-sm outline-none focus:bg-cream-50"
        />
        <Search className="w-4 h-4 text-charcoal-600 absolute left-3 top-3.5" />
      </div>

      {/* Circle Grid */}
      {filteredCommunities.length === 0 ? (
        <div className="p-10 text-center border-2 border-dashed border-charcoal-400 bg-white font-mono space-y-3">
          <p className="text-sm font-bold text-charcoal-900">No Skill Circles match "{search}".</p>
          <Button variant="secondary" size="sm" onClick={() => setSearch('')}>
            Clear Search
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCommunities.map((community) => (
            <CommunityCard key={community.id} community={community} />
          ))}
        </div>
      )}

      {/* Create Circle Modal */}
      {createModalOpen && (
        <Modal
          isOpen={createModalOpen}
          onClose={() => setCreateModalOpen(false)}
          title="Create a Campus Skill Circle"
          subtitle="Gather like-minded peers for group study jams and project building"
          maxWidth="max-w-md"
        >
          <form onSubmit={handleCreateCircle} className="space-y-4 font-mono text-xs">
            <div>
              <label className="block uppercase font-bold text-charcoal-800 mb-1">
                Circle Name:
              </label>
              <input
                type="text"
                required
                value={newCircleName}
                onChange={(e) => setNewCircleName(e.target.value)}
                placeholder="e.g. Rust & Low-Level Systems"
                className="w-full px-3 py-2 bg-cream-50 border-2 border-charcoal-900 font-sans text-sm outline-none focus:bg-white"
              />
            </div>

            <div>
              <label className="block uppercase font-bold text-charcoal-800 mb-1">
                Category:
              </label>
              <select
                value={newCircleCategory}
                onChange={(e) => setNewCircleCategory(e.target.value)}
                className="w-full px-3 py-2 bg-cream-50 border-2 border-charcoal-900 font-sans text-sm outline-none focus:bg-white"
              >
                <option>Technology</option>
                <option>Design</option>
                <option>Creative</option>
                <option>Engineering</option>
                <option>Business</option>
                <option>Career</option>
              </select>
            </div>

            <div>
              <label className="block uppercase font-bold text-charcoal-800 mb-1">
                Description & Mission:
              </label>
              <textarea
                rows={3}
                required
                value={newCircleDesc}
                onChange={(e) => setNewCircleDesc(e.target.value)}
                placeholder="What topics will you explore and how will members collaborate?"
                className="w-full px-3 py-2 bg-cream-50 border-2 border-charcoal-900 font-sans text-sm outline-none focus:bg-white resize-none"
              />
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <Button variant="secondary" size="md" onClick={() => setCreateModalOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" variant="primary" size="md">
                Launch Circle 🎉
              </Button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
};

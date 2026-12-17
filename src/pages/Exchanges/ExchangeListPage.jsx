import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Repeat, Plus } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ExchangeCard } from '../../components/cards/ExchangeCard';
import { Button } from '../../components/common/Button';
import { EmptyState } from '../../components/common/StateViews';
import { Starburst } from '../../components/common/GraphicAccents';
import { NewExchangeModal } from '../../components/exchange/NewExchangeModal';

export const ExchangeListPage = () => {
  const { exchanges, users, currentUser } = useApp();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('all'); // all | active | scheduled | requested | completed
  const [newModalOpen, setNewModalOpen] = useState(false);

  const filterCounts = {
    all: exchanges.length,
    active: exchanges.filter(e => e.status === 'In Progress').length,
    scheduled: exchanges.filter(e => e.status === 'Scheduled').length,
    requested: exchanges.filter(e => e.status === 'Requested').length,
    completed: exchanges.filter(e => e.status === 'Completed').length
  };

  const filteredExchanges = exchanges.filter(e => {
    if (activeTab === 'active') return e.status === 'In Progress';
    if (activeTab === 'scheduled') return e.status === 'Scheduled';
    if (activeTab === 'requested') return e.status === 'Requested';
    if (activeTab === 'completed') return e.status === 'Completed';
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 select-none">
      {/* Header Banner */}
      <div className="border-3 border-charcoal-900 bg-white p-6 sm:p-8 shadow-editorial-lg flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden">
        <Starburst className="absolute -top-6 -right-6 w-24 h-24 text-sun-400 opacity-25 pointer-events-none" points={12} />

        <div className="space-y-2 relative z-10">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs uppercase font-extrabold text-coral-600 bg-coral-50 px-2 py-0.5 border border-coral-200">
              Exchange Management
            </span>
            <span className="font-mono text-xs text-charcoal-600">
              {currentUser.completedExchanges} Lifetime Swaps
            </span>
          </div>

          <h1 className="font-display font-black text-3xl sm:text-4xl text-charcoal-900">
            Your Skill Exchanges
          </h1>

          <p className="font-sans text-sm text-charcoal-700 max-w-xl">
            Track active teaching sessions, confirm pending peer proposals, and launch scheduled collaboration rooms.
          </p>
        </div>

        <div className="flex-shrink-0">
          <Button
            variant="primary"
            size="md"
            onClick={() => setNewModalOpen(true)}
            icon={Plus}
          >
            Start an Exchange ⚡
          </Button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div
        role="tablist"
        aria-label="Filter exchanges by status"
        className="flex items-center gap-2 border-b-2 border-charcoal-900 pb-3 overflow-x-auto no-scrollbar font-mono text-xs"
      >
        {[
          { id: 'all', label: 'All Exchanges' },
          { id: 'active', label: 'In Progress' },
          { id: 'scheduled', label: 'Scheduled' },
          { id: 'requested', label: 'Proposals' },
          { id: 'completed', label: 'Completed' }
        ].map(tab => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-3 py-1.5 border-2 font-bold transition-all whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === tab.id
                ? 'bg-charcoal-900 text-cream-50 border-charcoal-900 shadow-editorial-sm'
                : 'bg-white text-charcoal-800 border-charcoal-400 hover:bg-cream-100'
            }`}
          >
            <span>{tab.label}</span>
            <span className={`px-1.5 py-0.2 text-[10px] rounded-xs ${
              activeTab === tab.id ? 'bg-coral-500 text-white' : 'bg-cream-200 text-charcoal-800'
            }`}>
              {filterCounts[tab.id]}
            </span>
          </button>
        ))}
      </div>

      {/* Exchange Cards Grid */}
      {filteredExchanges.length === 0 ? (
        <EmptyState
          icon={Repeat}
          title="No exchanges found in this tab."
          description={activeTab !== 'all' ? 'Switch back to All Exchanges or browse AI matches to start a new swap.' : 'Discover peers and propose your next mutual skill swap!'}
          actionLabel={activeTab !== 'all' ? 'Show All Exchanges' : 'Browse AI Matches →'}
          onAction={activeTab !== 'all' ? () => setActiveTab('all') : () => navigate('/matches')}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredExchanges.map((exch) => (
            <ExchangeCard key={exch.id} exchange={exch} />
          ))}
        </div>
      )}

      {/* New Exchange Modal */}
      {newModalOpen && (
        <NewExchangeModal
          isOpen={newModalOpen}
          onClose={() => setNewModalOpen(false)}
          targetUser={users.find(u => u.id !== currentUser.id) || users[1]}
        />
      )}
    </div>
  );
};

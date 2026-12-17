import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Coins, ArrowUpRight, ArrowDownLeft, Sparkles, TrendingUp, Filter, Plus, CreditCard, ShieldCheck, Download } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Button } from '../../components/common/Button';
import { Modal } from '../../components/common/Modal';
import { EmptyState } from '../../components/common/StateViews';
import { Starburst, ComicBadge } from '../../components/common/GraphicAccents';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import {
  computeCreditStats,
  buildCreditChartData,
  computePendingEscrow,
  formatCreditNetLabel
} from '../../utils/creditAnalytics';
import { buildTransactionsCSV, downloadTextFile } from '../../utils/exporters';

export const CreditsPage = () => {
  const { currentUser, transactions, exchanges, showToast, triggerConfetti } = useApp();
  const [filterType, setFilterType] = useState('all'); // all | earned | spent
  const [earnModalOpen, setEarnModalOpen] = useState(false);
  const [spendModalOpen, setSpendModalOpen] = useState(false);

  const { totalEarned, totalSpent, netChange } = computeCreditStats(transactions);
  const pendingEscrow = computePendingEscrow(exchanges);
  const netLabel = formatCreditNetLabel(netChange);
  const chartData = buildCreditChartData(transactions, currentUser.credits);

  const filteredTransactions = transactions.filter(t => {
    if (filterType === 'earned') return t.type === 'earned';
    if (filterType === 'spent') return t.type === 'spent';
    return true;
  });

  const handleExportLedger = () => {
    const csv = buildTransactionsCSV(filteredTransactions);
    downloadTextFile('skillswap-credit-ledger.csv', csv, 'text/csv;charset=utf-8');
    showToast(`Exported ${filteredTransactions.length} ledger entries to CSV!`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 select-none">
      {/* 1. Header Balance Wallet Card */}
      <div className="border-3 border-charcoal-900 bg-sun-400 p-6 sm:p-8 shadow-editorial-lg relative overflow-hidden">
        <Starburst className="absolute top-4 right-8 w-28 h-28 text-sun-300 opacity-60 pointer-events-none" points={14} />

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative z-10">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs uppercase font-black text-charcoal-900 bg-white px-2 py-0.5 border border-charcoal-900 shadow-editorial-sm">
                OFFICIAL TIME BANK WALLET
              </span>
              <span className="font-mono text-xs text-charcoal-800 font-bold">
                1 Teaching Hour = 10 Skill Credits
              </span>
            </div>

            <div className="font-display font-black text-4xl sm:text-5xl text-charcoal-950 flex items-center gap-2">
              {currentUser.credits} <span className="text-2xl sm:text-3xl font-mono">Skill Credits</span>
            </div>

            <p className="font-sans text-xs sm:text-sm text-charcoal-800 max-w-lg font-medium">
              Earn credits by sharing what you know with campus peers. Spend credits anytime to learn from any expert mentor.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button
              variant="navy"
              size="md"
              onClick={() => setEarnModalOpen(true)}
            >
              Earn Credits ⚡
            </Button>
            <Button
              variant="outline"
              size="md"
              onClick={() => setSpendModalOpen(true)}
            >
              Redeem / Spend CR
            </Button>
          </div>
        </div>

        {/* Mini stats row */}
        <div className="grid grid-cols-3 gap-3 mt-6 pt-6 border-t-2 border-charcoal-900 font-mono text-xs">
          <div className="p-3 bg-white border-2 border-charcoal-900 shadow-editorial-sm">
            <div className="text-charcoal-500 font-bold">TOTAL EARNED</div>
            <div className="text-xl font-black text-emerald-700">+{totalEarned} CR</div>
          </div>
          <div className="p-3 bg-white border-2 border-charcoal-900 shadow-editorial-sm">
            <div className="text-charcoal-500 font-bold">TOTAL SPENT</div>
            <div className="text-xl font-black text-coral-600">-{totalSpent} CR</div>
          </div>
          <div className="p-3 bg-white border-2 border-charcoal-900 shadow-editorial-sm">
            <div className="text-charcoal-500 font-bold">PENDING ESCROW</div>
            <div className="text-xl font-black text-charcoal-900">{pendingEscrow} CR</div>
          </div>
        </div>
      </div>

      {/* 2. Credit Velocity Chart (Recharts) */}
      <div className="border-3 border-charcoal-900 bg-white p-6 shadow-editorial space-y-4">
        <div className="flex justify-between items-center border-b-2 border-charcoal-900 pb-3">
          <div>
            <h3 className="font-display font-black text-xl text-charcoal-900">Credit Velocity & Balance Trend</h3>
            <p className="font-mono text-xs text-charcoal-500">Skill currency earned from peer teaching</p>
          </div>
          <span className="font-mono text-xs bg-emerald-100 text-emerald-900 border border-emerald-400 font-bold px-2 py-0.5">
            {netLabel}
          </span>
        </div>

        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorCredits" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#FF5733" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#FF5733" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="date" stroke="#121826" fontSize={11} fontFamily="JetBrains Mono" />
              <YAxis stroke="#121826" fontSize={11} fontFamily="JetBrains Mono" />
              <Tooltip
                contentStyle={{ backgroundColor: '#FAF7F2', borderColor: '#121826', borderWidth: 2, fontFamily: 'JetBrains Mono', fontSize: 12, fontWeight: 'bold' }}
              />
              <Area type="monotone" dataKey="balance" stroke="#121826" strokeWidth={2.5} fillOpacity={1} fill="url(#colorCredits)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 3. Transaction Ledger */}
      <div className="border-3 border-charcoal-900 bg-white p-6 shadow-editorial space-y-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b-2 border-charcoal-900 pb-3">
          <div>
            <h3 className="font-display font-black text-xl text-charcoal-900">Skill Credit Activity Log</h3>
            <p className="font-mono text-xs text-charcoal-500">Cryptographically verifiable student ledger</p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Filter Pills */}
            <div className="flex items-center gap-1 font-mono text-xs" role="group" aria-label="Filter transactions">
              {['all', 'earned', 'spent'].map(type => (
                <button
                  key={type}
                  type="button"
                  aria-pressed={filterType === type}
                  onClick={() => setFilterType(type)}
                  className={`px-2.5 py-1 border font-bold capitalize ${
                    filterType === type
                      ? 'bg-charcoal-900 text-cream-50 border-charcoal-900'
                      : 'bg-white text-charcoal-700 border-charcoal-300 hover:bg-cream-100'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>

            <Button
              variant="secondary"
              size="sm"
              onClick={handleExportLedger}
              icon={Download}
            >
              Export CSV
            </Button>
          </div>
        </div>

        {filteredTransactions.length === 0 ? (
          <EmptyState
            icon={Coins}
            title="No transactions in this filter yet."
            description="Complete a teaching or learning session to populate your ledger."
            actionLabel="View All Activity"
            onAction={() => setFilterType('all')}
          />
        ) : (
          <div className="divide-y divide-cream-300">
            {filteredTransactions.map((tx) => (
              <div key={tx.id} className="py-3.5 flex items-center justify-between gap-4 font-mono text-xs">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full border border-charcoal-900 flex items-center justify-center font-bold ${
                    tx.type === 'earned' ? 'bg-emerald-100 text-emerald-800' : 'bg-coral-100 text-coral-800'
                  }`}>
                    {tx.type === 'earned' ? <ArrowDownLeft className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-sm text-charcoal-900">{tx.title}</h4>
                    <p className="text-[11px] text-charcoal-500">{tx.date} · {tx.category}</p>
                  </div>
                </div>

                <div className="text-right">
                  <div className={`font-black text-base ${tx.type === 'earned' ? 'text-emerald-700' : 'text-coral-600'}`}>
                    {tx.type === 'earned' ? `+${tx.amount}` : `-${tx.amount}`} CR
                  </div>
                  <div className="text-[10px] text-charcoal-500">Bal: {tx.balanceAfter} CR</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Earn Credits Modal */}
      {earnModalOpen && (
        <Modal
          isOpen={earnModalOpen}
          onClose={() => setEarnModalOpen(false)}
          title="Ways to Earn Skill Credits"
          subtitle="SkillSwap Reward Engine"
          maxWidth="max-w-lg"
        >
          <div className="space-y-4 font-mono text-xs">
            <div className="p-3.5 bg-sun-100 border-2 border-charcoal-900 space-y-1">
              <div className="font-bold text-sm text-charcoal-900">1. Peer 1-on-1 Teaching Session</div>
              <p className="text-charcoal-700 font-sans">Teach any peer for 1 hour to automatically receive +10 verified Skill Credits upon session completion.</p>
            </div>

            <div className="p-3.5 bg-coral-50 border-2 border-charcoal-900 space-y-1">
              <div className="font-bold text-sm text-charcoal-900">2. Host a Circle Study Jam</div>
              <p className="text-charcoal-700 font-sans">Lead a 45-minute live coding or design teardown in any Skill Circle to earn +30 Skill Credits.</p>
            </div>

            <div className="p-3.5 bg-emerald-50 border-2 border-charcoal-900 space-y-1">
              <div className="font-bold text-sm text-charcoal-900">3. Pass a Skill Assessment Benchmark</div>
              <p className="text-charcoal-700 font-sans">Verify a skill in your Skill Passport through GitHub repo verification for a one-time +20 CR bonus.</p>
            </div>

            <div className="pt-2 flex justify-end">
              <Button variant="primary" size="md" onClick={() => setEarnModalOpen(false)}>
                Find Students to Teach →
              </Button>
            </div>
          </div>
        </Modal>
      )}

      {/* Spend Credits Modal */}
      {spendModalOpen && (
        <Modal
          isOpen={spendModalOpen}
          onClose={() => setSpendModalOpen(false)}
          title="Spend Your Skill Credits"
          subtitle={`Current Available Balance: ${currentUser.credits} CR`}
          maxWidth="max-w-md"
        >
          <div className="space-y-4">
            <div className="p-3 bg-cream-100 border-2 border-charcoal-900 font-mono text-xs space-y-2">
              <div className="flex justify-between font-bold text-charcoal-900">
                <span>1 Hour 1-on-1 Mentoring</span>
                <span className="text-coral-600">10 CR</span>
              </div>
              <div className="flex justify-between font-bold text-charcoal-900">
                <span>Circle Masterclass Access</span>
                <span className="text-coral-600">15 CR</span>
              </div>
              <div className="flex justify-between font-bold text-charcoal-900">
                <span>Expert Portfolio Teardown</span>
                <span className="text-coral-600">25 CR</span>
              </div>
            </div>

            <p className="font-sans text-xs text-charcoal-600">
              Browse the Discover tab or AI Matches tab to book sessions with top rated student mentors using your credits.
            </p>

            <div className="pt-2 flex justify-end gap-2">
              <Button variant="secondary" size="md" onClick={() => setSpendModalOpen(false)}>
                Close
              </Button>
              <Link to="/discover">
                <Button variant="primary" size="md">
                  Browse Mentors →
                </Button>
              </Link>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

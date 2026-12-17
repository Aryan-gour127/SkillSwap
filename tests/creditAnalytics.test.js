import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  computeCreditStats,
  buildCreditChartData,
  computePendingEscrow,
  formatCreditNetLabel
} from '../src/utils/creditAnalytics.js';
import { INITIAL_TRANSACTIONS, INITIAL_EXCHANGES } from '../src/data/seedData.js';

describe('creditAnalytics utilities', () => {
  it('computes totalEarned, totalSpent, and netChange accurately', () => {
    const stats = computeCreditStats(INITIAL_TRANSACTIONS);
    assert.equal(stats.totalEarned, 70);
    assert.equal(stats.totalSpent, 25);
    assert.equal(stats.netChange, 45);
    assert.deepEqual(computeCreditStats([]), { totalEarned: 0, totalSpent: 0, netChange: 0 });
  });

  it('builds chronological chart series and appends Today point when balance changes', () => {
    const series = buildCreditChartData(INITIAL_TRANSACTIONS, 258);
    assert.equal(series[0].date, 'Aug 01, 2026');
    assert.equal(series[0].balance, 188);
    assert.equal(series[series.length - 1].date, 'Today');
    assert.equal(series[series.length - 1].balance, 258);
  });

  it('handles empty transactions cleanly', () => {
    assert.deepEqual(buildCreditChartData([], 100), [{ date: 'Today', balance: 100 }]);
  });

  it('computes pending escrow across active Skill Credits exchanges and formats net labels', () => {
    assert.equal(computePendingEscrow(INITIAL_EXCHANGES), 10);
    assert.equal(computePendingEscrow([]), 0);
    assert.equal(formatCreditNetLabel(45), '+45 CR Net');
    assert.equal(formatCreditNetLabel(-15), '-15 CR Net');
    assert.equal(formatCreditNetLabel(0), '0 CR Net');
  });
});

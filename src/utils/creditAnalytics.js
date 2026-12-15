/**
 * Pure analytics helpers for Skill Credit wallet calculations and chart series.
 */

/**
 * Computes earned, spent, and net credit totals from a transaction list.
 */
export function computeCreditStats(transactions = []) {
  let totalEarned = 0;
  let totalSpent = 0;

  for (const tx of transactions) {
    const amount = Number(tx?.amount) || 0;
    if (tx?.type === 'earned') {
      totalEarned += amount;
    } else if (tx?.type === 'spent') {
      totalSpent += amount;
    }
  }

  return {
    totalEarned,
    totalSpent,
    netChange: totalEarned - totalSpent
  };
}

/**
 * Builds chronological credit balance chart data from newest-first transactions.
 */
export function buildCreditChartData(transactions = [], currentBalance = 0) {
  if (!Array.isArray(transactions) || transactions.length === 0) {
    return [{ date: 'Today', balance: Number(currentBalance) || 0 }];
  }

  const chronological = [...transactions]
    .reverse()
    .map((tx) => ({
      date: tx.date || 'Session',
      balance: Number(tx.balanceAfter) || 0
    }));

  const lastPoint = chronological[chronological.length - 1];
  const safeBalance = Number(currentBalance) || 0;

  if (!lastPoint || lastPoint.date !== 'Today' || lastPoint.balance !== safeBalance) {
    chronological.push({ date: 'Today', balance: safeBalance });
  }

  return chronological;
}

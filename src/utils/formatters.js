/**
 * Pure formatting and domain calculation helpers for SkillSwap.
 */

export const VERIFICATION_TIERS = [
  { level: 1, name: 'Novice', requirement: 'Self Declared' },
  { level: 2, name: 'Learner', requirement: 'Active Study' },
  { level: 3, name: 'Contributor', requirement: '3+ Exchanges' },
  { level: 4, name: 'Expert', requirement: '10+ Exchanges' },
  { level: 5, name: 'Mentor', requirement: '50+ Hours' }
];

/**
 * Formats a numeric amount in Indian Rupees (e.g. ₹499).
 */
export function formatCurrencyINR(amount) {
  const safe = Number.isFinite(Number(amount)) ? Number(amount) : 0;
  return `₹${Math.round(safe).toLocaleString('en-IN')}`;
}

/**
 * Formats Skill Credits balance with CR suffix.
 */
export function formatCredits(credits) {
  const safe = Number.isFinite(Number(credits)) ? Math.round(Number(credits)) : 0;
  return `${safe} CR`;
}

/**
 * Computes updated weighted reputation rounded to 1 decimal place.
 */
export function computeWeightedReputation(currentRep = 4.8, completedCount = 0, newRating = 5) {
  const safeCount = Math.max(0, Number(completedCount) || 0);
  const safeRating = Math.min(5, Math.max(1, Number(newRating) || 5));
  const safeRep = Number(currentRep) || 0;
  const weighted = (safeRep * safeCount + safeRating) / (safeCount + 1);
  return Number(weighted.toFixed(1));
}

/**
 * Derives the current skill verification tier (1-5) from user stats.
 */
export function getVerificationTier(user) {
  if (!user) return VERIFICATION_TIERS[0];
  const teachingHours = Number(user.teachingHours) || 0;
  const completedExchanges = Number(user.completedExchanges) || 0;
  const learningHours = Number(user.learningHours) || 0;

  if (teachingHours >= 50) return VERIFICATION_TIERS[4];
  if (completedExchanges >= 10) return VERIFICATION_TIERS[3];
  if (completedExchanges >= 3) return VERIFICATION_TIERS[2];
  if (learningHours > 0 || (user.skillsWanted?.length || 0) > 0) return VERIFICATION_TIERS[1];
  return VERIFICATION_TIERS[0];
}

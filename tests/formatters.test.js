import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  formatCurrencyINR,
  formatCredits,
  computeWeightedReputation,
  getVerificationTier
} from '../src/utils/formatters.js';

describe('formatters utilities', () => {
  it('formats INR currency and Skill Credits safely', () => {
    assert.equal(formatCurrencyINR(499), '₹499');
    assert.equal(formatCurrencyINR(1250), '₹1,250');
    assert.equal(formatCurrencyINR('bad'), '₹0');

    assert.equal(formatCredits(248), '248 CR');
    assert.equal(formatCredits(10.6), '11 CR');
    assert.equal(formatCredits(null), '0 CR');
  });

  it('computes weighted reputation clamped to 1..5', () => {
    assert.equal(computeWeightedReputation(4.8, 12, 5), 4.8);
    assert.equal(computeWeightedReputation(4.0, 1, 5), 4.5);
    assert.equal(computeWeightedReputation(0, 0, 10), 5);
    assert.equal(computeWeightedReputation(5, 1, 0), 5);
  });

  it('derives skill verification tier from user stats', () => {
    assert.equal(getVerificationTier(null).name, 'Novice');
    assert.equal(getVerificationTier({ teachingHours: 0, completedExchanges: 0 }).name, 'Novice');
    assert.equal(getVerificationTier({ learningHours: 4, completedExchanges: 0 }).name, 'Learner');
    assert.equal(getVerificationTier({ completedExchanges: 4 }).name, 'Contributor');
    assert.equal(getVerificationTier({ completedExchanges: 12, teachingHours: 38 }).name, 'Expert');
    assert.equal(getVerificationTier({ completedExchanges: 20, teachingHours: 58 }).name, 'Mentor');
  });
});

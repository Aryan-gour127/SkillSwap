import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  INITIAL_CURRENT_USER,
  MOCK_USERS,
  ALL_SKILL_CATEGORIES,
  SKILL_TAXONOMY,
  INITIAL_EXCHANGES,
  INITIAL_TRANSACTIONS,
  INITIAL_COMMUNITIES,
  INITIAL_SERVICES,
  INITIAL_NOTIFICATIONS
} from '../src/data/seedData.js';
import { getRankedMatches } from '../src/services/matchingService.js';

describe('seedData integrity', () => {
  it('seeds expected counts for users, taxonomy, exchanges, and marketplace entities', () => {
    assert.equal(MOCK_USERS.length, 10);
    assert.equal(MOCK_USERS[0].id, INITIAL_CURRENT_USER.id);
    assert.equal(ALL_SKILL_CATEGORIES.length, 12);
    assert.equal(SKILL_TAXONOMY.length, 28);
    assert.equal(INITIAL_EXCHANGES.length, 4);
    assert.equal(INITIAL_TRANSACTIONS.length, 6);
    assert.equal(INITIAL_COMMUNITIES.length, 5);
    assert.equal(INITIAL_SERVICES.length, 4);
    assert.equal(INITIAL_NOTIFICATIONS.length, 4);
  });

  it('has unique IDs and usernames across MOCK_USERS and valid skill categories', () => {
    const ids = new Set(MOCK_USERS.map((u) => u.id));
    const usernames = new Set(MOCK_USERS.map((u) => u.username));
    assert.equal(ids.size, MOCK_USERS.length);
    assert.equal(usernames.size, MOCK_USERS.length);

    for (const skill of SKILL_TAXONOMY) {
      assert.ok(ALL_SKILL_CATEGORIES.includes(skill.category), `Unexpected category: ${skill.category}`);
      assert.ok(skill.learnersCount > 0 && skill.teachersCount > 0);
    }
  });

  it('references valid peer user IDs from exchanges and services', () => {
    const userIds = new Set(MOCK_USERS.map((u) => u.id));

    for (const ex of INITIAL_EXCHANGES) {
      assert.ok(userIds.has(ex.partnerId), `Missing partnerId ${ex.partnerId}`);
    }

    for (const srv of INITIAL_SERVICES) {
      assert.ok(userIds.has(srv.creatorId), `Missing creatorId ${srv.creatorId}`);
      assert.ok(srv.price > 0);
    }
  });

  it('produces valid ranked AI matches for the default demo persona', () => {
    const matches = getRankedMatches(INITIAL_CURRENT_USER, MOCK_USERS);
    assert.equal(matches.length, MOCK_USERS.length - 1);
    assert.ok(matches[0].totalScore >= matches[matches.length - 1].totalScore);
    assert.ok(matches.some((m) => m.reciprocalMatch));
  });
});

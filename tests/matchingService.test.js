import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  SKILL_SEMANTIC_CLUSTERS,
  areSkillsSemanticallyRelated,
  calculateMatchScore,
  getRankedMatches
} from '../src/services/matchingService.js';

describe('areSkillsSemanticallyRelated', () => {
  it('returns false when either skill is missing or empty', () => {
    assert.equal(areSkillsSemanticallyRelated('', 'React'), false);
    assert.equal(areSkillsSemanticallyRelated('React', ''), false);
    assert.equal(areSkillsSemanticallyRelated(null, 'React'), false);
    assert.equal(areSkillsSemanticallyRelated('React', undefined), false);
  });

  it('matches identical or substring skill names case-insensitively', () => {
    assert.equal(areSkillsSemanticallyRelated('React', 'react'), true);
    assert.equal(areSkillsSemanticallyRelated('Python', 'Python & FastAPI'), true);
  });

  it('matches distinct skills within the same semantic cluster', () => {
    assert.ok(SKILL_SEMANTIC_CLUSTERS['Game Development']);
    assert.equal(areSkillsSemanticallyRelated('Blender', 'Godot Engine'), true);
    assert.equal(areSkillsSemanticallyRelated('React', 'TailwindCSS'), true);
    assert.equal(areSkillsSemanticallyRelated('PyTorch', 'NLP'), true);
  });

  it('returns false for unrelated skills across different domains', () => {
    assert.equal(areSkillsSemanticallyRelated('Ansys FEA Simulation', 'Acoustic & Electric Guitar'), false);
  });
});

describe('calculateMatchScore', () => {
  const baseUser = {
    id: 'u-1',
    name: 'Aryan',
    college: 'IIT Delhi',
    department: 'Computer Science',
    location: 'New Delhi',
    rating: 4.9,
    verificationStatus: 'verified',
    availability: ['Saturday Afternoons'],
    skillsOffered: [{ name: 'Python', percentage: 85 }],
    skillsWanted: [{ name: 'Blender' }]
  };

  it('returns zeroed score for null inputs or self-comparison', () => {
    const selfMatch = calculateMatchScore(baseUser, baseUser);
    assert.equal(selfMatch.totalScore, 0);
    assert.equal(selfMatch.reciprocalMatch, false);
    assert.equal(calculateMatchScore(null, baseUser).totalScore, 0);
    assert.equal(calculateMatchScore(baseUser, null).totalScore, 0);
  });

  it('detects reciprocal two-way matches and scores higher than one-way matches', () => {
    const reciprocalPeer = {
      id: 'u-2',
      name: 'Aarav',
      college: 'IIT Delhi',
      department: 'Design',
      location: 'New Delhi',
      rating: 4.9,
      verificationStatus: 'verified',
      availability: ['Weekend Mornings'],
      skillsOffered: [{ name: 'Blender', percentage: 90 }],
      skillsWanted: [{ name: 'Python' }]
    };

    const oneWayPeer = {
      ...reciprocalPeer,
      id: 'u-3',
      skillsWanted: [{ name: 'Financial Modeling' }]
    };

    const reciprocalResult = calculateMatchScore(baseUser, reciprocalPeer);
    const oneWayResult = calculateMatchScore(baseUser, oneWayPeer);

    assert.equal(reciprocalResult.reciprocalMatch, true);
    assert.equal(oneWayResult.reciprocalMatch, false);
    assert.equal(reciprocalResult.directSkillsWeCanLearn.length, 1);
    assert.equal(reciprocalResult.directSkillsWeCanTeach.length, 1);
    assert.ok(reciprocalResult.totalScore > oneWayResult.totalScore);
    assert.ok(reciprocalResult.totalScore >= 45 && reciprocalResult.totalScore <= 99);
    assert.equal(reciprocalResult.breakdown.location, 10);
    assert.match(reciprocalResult.reasonSummary, /^Perfect two-way match:/);
    assert.match(oneWayResult.reasonSummary, /^One-way match:/);
  });

  it('computes location, availability, experience, and reputation factor breakdowns accurately', () => {
    const delhiClusterPeer = {
      id: 'u-4',
      name: 'Riya',
      college: 'DTU',
      department: 'Design',
      location: 'Delhi NCR',
      rating: 4.5,
      verificationStatus: 'pending',
      availability: ['Weekday Evenings'],
      skillsOffered: [{ name: 'Financial Modeling', percentage: 70 }],
      skillsWanted: [{ name: 'Music Production (Ableton)' }]
    };

    const onlinePeer = {
      ...delhiClusterPeer,
      id: 'u-5',
      location: 'Mumbai'
    };

    const delhiRes = calculateMatchScore(baseUser, delhiClusterPeer);
    const onlineRes = calculateMatchScore(baseUser, onlinePeer);

    assert.equal(delhiRes.breakdown.skillCompatibility, 12);
    assert.equal(delhiRes.breakdown.goalCompatibility, 14);
    assert.equal(delhiRes.breakdown.availability, 12);
    assert.equal(delhiRes.breakdown.experience, 8);
    assert.equal(delhiRes.breakdown.location, 9);
    assert.equal(delhiRes.breakdown.reputation, 3);
    assert.equal(onlineRes.breakdown.location, 8);
    assert.match(delhiRes.reasonSummary, /^High synergistic domain match across Design\.$/);
  });
});

describe('getRankedMatches', () => {
  it('returns empty array when inputs are missing', () => {
    assert.deepEqual(getRankedMatches(null, []), []);
    assert.deepEqual(getRankedMatches({ id: 'u-1' }, null), []);
  });

  it('excludes currentUser and sorts peers by totalScore descending', () => {
    const currentUser = {
      id: 'u-1',
      college: 'IIT Delhi',
      location: 'New Delhi',
      availability: ['Weekend'],
      skillsOffered: [{ name: 'React', percentage: 90 }],
      skillsWanted: [{ name: 'Blender' }]
    };

    const peers = [
      currentUser,
      {
        id: 'u-low',
        name: 'Low Synergy',
        college: 'Other College',
        department: 'Finance',
        location: 'Mumbai',
        rating: 4.2,
        availability: ['Weekdays'],
        skillsOffered: [{ name: 'Financial Modeling', percentage: 70 }],
        skillsWanted: [{ name: 'Startup Valuation' }]
      },
      {
        id: 'u-high',
        name: 'High Synergy',
        college: 'IIT Delhi',
        department: '3D Art',
        location: 'New Delhi',
        rating: 4.9,
        verificationStatus: 'verified',
        availability: ['Saturday'],
        skillsOffered: [{ name: 'Blender', percentage: 92 }],
        skillsWanted: [{ name: 'React' }]
      }
    ];

    const ranked = getRankedMatches(currentUser, peers);
    assert.equal(ranked.length, 2);
    assert.equal(ranked[0].user.id, 'u-high');
    assert.equal(ranked[1].user.id, 'u-low');
    assert.ok(ranked[0].totalScore >= ranked[1].totalScore);
  });
});

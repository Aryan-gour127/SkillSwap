import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { AI_ADVISOR_PROMPTS, generateAIAdvisorReply } from '../src/services/aiAdvisorService.js';
import { INITIAL_CURRENT_USER, MOCK_USERS } from '../src/data/seedData.js';

describe('aiAdvisorService', () => {
  it('exposes curated starter prompts', () => {
    assert.equal(AI_ADVISOR_PROMPTS.length, 4);
  });

  it('recommends Blender and 3D peers dynamically from users list', () => {
    const reply = generateAIAdvisorReply('Who can teach me Blender & 3D art?', INITIAL_CURRENT_USER, MOCK_USERS);
    assert.match(reply, /Aarav Sharma/);
    assert.match(reply, /Kabir Verma/);
  });

  it('returns frontend roadmap, passport advice, and game team recommendations', () => {
    const roadmap = generateAIAdvisorReply('What should I learn for frontend roadmap?', INITIAL_CURRENT_USER, MOCK_USERS);
    assert.match(roadmap, /Creative Frontend Roadmap/);

    const passport = generateAIAdvisorReply('How can I boost my Skill Passport reputation?', INITIAL_CURRENT_USER, MOCK_USERS);
    assert.match(passport, /4\.8\/5\.0/);
    assert.match(passport, /38 teaching hours/);

    const game = generateAIAdvisorReply('Find people who can help me build a game', INITIAL_CURRENT_USER, MOCK_USERS);
    assert.match(game, /Dev Patel/);
    assert.match(game, /Rohan Gupta/);
  });

  it('personalizes fallback reply using active user profile', () => {
    const customUser = {
      name: 'Riya Sen',
      college: 'NID Ahmedabad',
      skillsWanted: [{ name: 'React' }, { name: 'Framer Motion' }]
    };
    const reply = generateAIAdvisorReply('Any general tips?', customUser, MOCK_USERS);
    assert.match(reply, /Riya Sen/);
    assert.match(reply, /NID Ahmedabad/);
    assert.match(reply, /React & Framer Motion/);
  });
});

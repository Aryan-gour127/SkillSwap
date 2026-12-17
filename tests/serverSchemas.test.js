import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { userSchema } from '../server/models/User.js';
import { exchangeSchema } from '../server/models/Exchange.js';
import { VERIFICATION_TIERS } from '../src/utils/formatters.js';

describe('server model schemas and env template', () => {
  it('aligns userSchema skill levels with VERIFICATION_TIERS', () => {
    const schemaLevels = userSchema.skillsOffered[0].level.enum;
    const tierNames = VERIFICATION_TIERS.map((t) => t.name);
    assert.deepEqual(schemaLevels, tierNames);
    assert.equal(userSchema.credits.default, 248);
    assert.deepEqual(userSchema.role.enum, ['student', 'mentor', 'freelancer', 'admin']);
  });

  it('defines expected exchange types, statuses, and defaults in exchangeSchema', () => {
    assert.deepEqual(exchangeSchema.type.enum, ['Skill-for-Skill', 'Skill Credits', 'Paid']);
    assert.deepEqual(exchangeSchema.status.enum, [
      'Requested',
      'Accepted',
      'Scheduled',
      'In Progress',
      'Completed',
      'Reviewed',
      'Cancelled'
    ]);
    assert.equal(exchangeSchema.creditsAmount.default, 10);
  });

  it('includes required backend keys in .env.example', () => {
    const envExample = fs.readFileSync(new URL('../.env.example', import.meta.url), 'utf8');
    for (const key of ['PORT=', 'MONGODB_URI=', 'JWT_SECRET=', 'CLIENT_URL=']) {
      assert.ok(envExample.includes(key), `Missing ${key} in .env.example`);
    }
  });

  it('declares /api/health, /api/info, and JSON 404 fallback in server.js', () => {
    const serverSource = fs.readFileSync(new URL('../server/server.js', import.meta.url), 'utf8');
    assert.match(serverSource, /app\.get\(['"]\/api\/health['"]/);
    assert.match(serverSource, /app\.get\(['"]\/api\/info['"]/);
    assert.match(serverSource, /res\.status\(404\)\.json/);
  });
});

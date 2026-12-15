import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readStorageJson, writeStorageJson } from '../src/utils/storage.js';

function createMockStorage(initial = {}, throwOnSet = false) {
  const map = new Map(Object.entries(initial));
  return {
    getItem: (key) => (map.has(key) ? map.get(key) : null),
    setItem: (key, val) => {
      if (throwOnSet) throw new Error('QuotaExceededError');
      map.set(key, String(val));
    }
  };
}

describe('storage utilities', () => {
  it('returns fallback when key is missing, empty, or storage unavailable', () => {
    const mock = createMockStorage({ empty: '' });
    assert.deepEqual(readStorageJson('missing', { ok: true }, mock), { ok: true });
    assert.deepEqual(readStorageJson('empty', [1, 2], mock), [1, 2]);
    assert.equal(readStorageJson('any', 'fallback', null), 'fallback');
  });

  it('recovers gracefully from malformed JSON in storage', () => {
    const mock = createMockStorage({ broken: '{not-valid-json' });
    assert.deepEqual(readStorageJson('broken', { safe: 1 }, mock), { safe: 1 });
  });

  it('round-trips JSON payloads and handles write errors safely', () => {
    const mock = createMockStorage();
    assert.equal(writeStorageJson('user', { id: 'u1', credits: 248 }, mock), true);
    assert.deepEqual(readStorageJson('user', null, mock), { id: 'u1', credits: 248 });

    const failing = createMockStorage({}, true);
    assert.equal(writeStorageJson('user', { id: 'u1' }, failing), false);
    assert.equal(writeStorageJson('user', { id: 'u1' }, null), false);
  });
});

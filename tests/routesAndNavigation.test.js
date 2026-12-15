import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const appSource = fs.readFileSync(path.resolve(__dirname, '../src/App.jsx'), 'utf8');

describe('App routing configuration', () => {
  it('declares all core public, application, and detail routes', () => {
    const requiredPaths = [
      '/',
      '/login',
      '/register',
      '/forgot-password',
      '/onboarding',
      '/dashboard',
      '/discover',
      '/matches',
      '/exchanges',
      '/exchange/:id',
      '/credits',
      '/messages',
      '/profile/:username',
      '/passport',
      '/community',
      '/community/:id',
      '/services',
      '/services/:id',
      '/services/create',
      '/college',
      '/admin',
      '/settings'
    ];

    for (const routePath of requiredPaths) {
      const pattern = new RegExp(`<Route\\s+path=["']${routePath.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}["']`);
      assert.match(appSource, pattern, `Expected route declaration for ${routePath}`);
    }
  });

  it('declares a wildcard catch-all route mapped to NotFoundPage', () => {
    assert.match(
      appSource,
      /<Route\s+path=["']\*["']\s+element=\{<NotFoundPage\s*\/>\}\s*\/>/,
      'Expected catch-all route rendering NotFoundPage'
    );
  });
});

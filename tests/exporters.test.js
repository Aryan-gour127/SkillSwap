import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { buildCampusReportCSV, buildTransactionsCSV } from '../src/utils/exporters.js';

describe('exporters utilities', () => {
  it('builds CSV header and data rows for campus skill gap report', () => {
    const csv = buildCampusReportCSV(
      [
        { skill: 'Python', demand: 480, supply: 210, gap: 'High Deficit' },
        { skill: 'Blender 3D', demand: 390, supply: 88, gap: 'Severe Deficit' }
      ],
      'IIT Delhi',
      'Fall 2026 Semester'
    );

    const lines = csv.split('\n');
    assert.equal(lines.length, 3);
    assert.equal(lines[0], 'College,Semester,Skill,Learner Demand,Teacher Supply,Gap Status');
    assert.equal(lines[1], 'IIT Delhi,Fall 2026 Semester,Python,480,210,High Deficit');
    assert.equal(lines[2], 'IIT Delhi,Fall 2026 Semester,Blender 3D,390,88,Severe Deficit');
  });

  it('escapes commas and double quotes in CSV cells', () => {
    const csv = buildCampusReportCSV(
      [{ skill: 'React, Next.js', demand: 100, supply: 50, gap: 'High "Urgent" Deficit' }],
      'SRCC, DU',
      'Spring 2026'
    );

    const lines = csv.split('\n');
    assert.equal(
      lines[1],
      '"SRCC, DU",Spring 2026,"React, Next.js",100,50,"High ""Urgent"" Deficit"'
    );
  });

  it('builds CSV export for Skill Credit transactions', () => {
    const csv = buildTransactionsCSV([
      {
        id: 'tx-1',
        title: 'Taught Godot 2D Physics, Tilemaps',
        type: 'earned',
        amount: 10,
        category: 'Teaching',
        date: 'Aug 14, 2026',
        balanceAfter: 258
      },
      {
        id: 'tx-2',
        title: 'Portfolio Teardown',
        type: 'spent',
        amount: 25,
        category: 'Learning',
        date: 'Aug 10, 2026',
        balanceAfter: 233
      }
    ]);

    const lines = csv.split('\n');
    assert.equal(lines.length, 3);
    assert.equal(lines[0], 'ID,Title,Type,Amount (CR),Category,Date,Balance After (CR)');
    assert.equal(lines[1], 'tx-1,"Taught Godot 2D Physics, Tilemaps",earned,+10,Teaching,"Aug 14, 2026",258');
    assert.equal(lines[2], 'tx-2,Portfolio Teardown,spent,-25,Learning,"Aug 10, 2026",233');
  });
});

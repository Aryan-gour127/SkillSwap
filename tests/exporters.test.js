import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { buildCampusReportCSV } from '../src/utils/exporters.js';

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
});

/**
 * Pure formatting and browser download utilities for SkillSwap exports.
 */

function escapeCsvCell(value) {
  const str = String(value ?? '');
  if (str.includes(',') || str.includes('"') || str.includes('\n')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

/**
 * Builds a CSV report string from campus skill supply/demand rows.
 */
export function buildCampusReportCSV(rows = [], college = 'Campus', semester = 'Fall 2026 Semester') {
  const header = ['College', 'Semester', 'Skill', 'Learner Demand', 'Teacher Supply', 'Gap Status'];
  const lines = [header.map(escapeCsvCell).join(',')];

  for (const row of rows) {
    lines.push([
      college,
      semester,
      row.skill,
      row.demand,
      row.supply,
      row.gap
    ].map(escapeCsvCell).join(','));
  }

  return lines.join('\n');
}

/**
 * Triggers a client-side file download for text, Markdown, or CSV content.
 */
export function downloadTextFile(filename, content, mimeType = 'text/plain;charset=utf-8') {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

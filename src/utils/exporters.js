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
 * Builds a CSV export of Skill Credit wallet transactions.
 */
export function buildTransactionsCSV(transactions = []) {
  const header = ['ID', 'Title', 'Type', 'Amount (CR)', 'Category', 'Date', 'Balance After (CR)'];
  const lines = [header.map(escapeCsvCell).join(',')];

  for (const tx of transactions) {
    lines.push([
      tx?.id ?? '',
      tx?.title ?? '',
      tx?.type ?? '',
      tx?.type === 'spent' ? `-${Number(tx?.amount) || 0}` : `+${Number(tx?.amount) || 0}`,
      tx?.category ?? '',
      tx?.date ?? '',
      tx?.balanceAfter ?? 0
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

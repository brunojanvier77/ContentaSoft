// The MCP setup table in mcp-config/README.md states how many tools each server has.
// Each <app>/mcp-server.md lists every tool under its own "### " heading.
// This test keeps the two in step. Run: node --test tests/mcp-count-parity.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const apps = ['contenta-converter', 'videorecompress', 'ai-video-enhancer', 'cad-converter'];
const readme = readFileSync(join(root, 'mcp-config', 'README.md'), 'utf8');

function headingCount(app) {
  const text = readFileSync(join(root, app, 'mcp-server.md'), 'utf8');
  return text.split(/\r?\n/).filter((line) => line.startsWith('### ')).length;
}

function statedCount(app) {
  const row = readme
    .split(/\r?\n/)
    .find((line) => line.startsWith('|') && line.includes(`(../${app}/mcp-server.md)`));
  assert.ok(row, `no setup-table row links to ../${app}/mcp-server.md`);
  // Columns: Server | Command | Tools | Reference
  const toolsCell = row.split('|')[3].trim();
  const match = toolsCell.match(/^(\d+)\s/);
  assert.ok(match, `Tools cell for ${app} does not start with a number: "${toolsCell}"`);
  return Number(match[1]);
}

for (const app of apps) {
  test(`${app}: README tool count matches mcp-server.md`, () => {
    const actual = headingCount(app);
    assert.ok(actual > 0, `${app}/mcp-server.md has no "### " tool headings`);
    assert.equal(statedCount(app), actual);
  });
}

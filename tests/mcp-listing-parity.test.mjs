// MCP listing parity: the tool counts and tool names in the READMEs must match
// the "### <tool>" headings of the generated mcp-server.md references.
// Run: node --test tests/mcp-listing-parity.test.mjs (no dependencies).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (rel) => readFileSync(join(root, rel), 'utf8');

// Tool names = "### name" headings in the generated reference.
function referenceTools(dir) {
  return read(`${dir}/mcp-server.md`)
    .split(/\r?\n/)
    .map((line) => /^### (\S+)\s*$/.exec(line))
    .filter(Boolean)
    .map((m) => m[1]);
}

// The "`<cli> serve` starts an MCP server with N tools..." sentence of a product README.
function serveSentence(dir, cli) {
  const line = read(`${dir}/README.md`)
    .split(/\r?\n/)
    .find((l) => l.startsWith(`\`${cli} serve\` starts an MCP server with `));
  assert.ok(line, `${dir}/README.md has no "\`${cli} serve\` starts an MCP server with" sentence`);
  const count = Number(/starts an MCP server with (\d+) tools/.exec(line)?.[1]);
  return { line, count };
}

test('root README.md MCP tool counts match the references', () => {
  const rows = [...read('README.md').matchAll(/\[(\d+)\]\(([\w-]+)\/mcp-server\.md\)/g)];
  const dirs = rows.map((m) => m[2]).sort();
  assert.deepEqual(dirs, ['ai-video-enhancer', 'cad-converter', 'contenta-converter', 'videorecompress']);
  for (const [, n, dir] of rows) {
    assert.equal(Number(n), referenceTools(dir).length, `README.md count for ${dir}`);
  }
});

test('contenta-converter/README.md tool count matches the reference', () => {
  const { count } = serveSentence('contenta-converter', 'contenta');
  assert.equal(count, referenceTools('contenta-converter').length);
});

test('cad-converter/README.md tool count and tool names match the reference', () => {
  const tools = referenceTools('cad-converter');
  const { line, count } = serveSentence('cad-converter', 'cadconvert');
  assert.equal(count, tools.length, 'cad-converter/README.md count');
  const named = [...line.matchAll(/`([a-z][a-z0-9_]*)`/g)].map((m) => m[1]);
  for (const name of named) {
    assert.ok(tools.includes(name), `cad-converter/README.md names \`${name}\`, which has no heading in mcp-server.md`);
  }
  // A partial enumeration is a listing mismatch: either name them all or none.
  if (named.length > 0) {
    assert.deepEqual([...named].sort(), [...tools].sort(), 'cad-converter/README.md tool list');
  }
});

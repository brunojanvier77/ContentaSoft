// One-call MCP tools: the CAD skill must send "make it web-ready" to web_ready_glb and the AI Video
// Enhancer skill must send tape captures to rescue_old_tape, each with the fallback for an older app.
// The plugins copy these skills verbatim (mcp-launcher/scripts/build-plugins.mjs).
// Run: node --test tests/skills-one-call-tools.test.mjs (no dependencies).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const skill = (name) => readFileSync(join(root, 'skills', name, 'SKILL.md'), 'utf8');

test('contenta-cad names web_ready_glb with its parameters and the convert_cad fallback', () => {
  const text = skill('contenta-cad');
  assert.match(text, /`web_ready_glb`/);
  for (const param of ['input_path', 'max_mb', 'output_dir']) {
    assert.match(text, new RegExp(`web_ready_glb\`[^\\n]*\`${param}\``), `web_ready_glb line names ${param}`);
  }
  assert.match(text, /without `web_ready_glb`[^\n]*`convert_cad`[^\n]*`max_size_mb`/, 'fallback to convert_cad with max_size_mb');
});

test('contenta-video-enhancer sends tape captures to rescue_old_tape first, with the enhance_video fallback', () => {
  const text = skill('contenta-video-enhancer');
  const line = text.split(/\r?\n/).find((l) => l.startsWith('- **MCP first:**') && l.includes('`rescue_old_tape`'));
  assert.ok(line, 'a line names rescue_old_tape');
  assert.match(line, /VHS/);
  assert.match(line, /`input_path`/);
  assert.match(line, /`output_dir`/);
  assert.match(line, /first/);
  assert.match(line, /`enhance_video`[^\n]*`tape_restoration`/, 'whole tape through enhance_video preset tape_restoration');
  assert.match(line, /says yes/, 'whole tape only on the user\'s yes');
  assert.match(line, /without `rescue_old_tape`[^\n]*`enhance_video`[^\n]*`clip`/, 'fallback: enhance_video clip/compare');
});

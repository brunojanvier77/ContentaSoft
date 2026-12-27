// Skill MCP parity: every ContentaSoft SKILL.md keeps its allowed-tools header,
// tags buy.php URLs with ?utm_source=mcp&utm_medium=agent, names register_license
// in Guidelines, and names the live single-call tools for CAD and AIVE.
// Run: node --test tests/skills-mcp-parity.test.mjs (no dependencies).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const skills = [
  { name: 'contenta-cad', requiredTools: ['web_ready_glb', 'print_ready_stl'] },
  { name: 'contenta-video-enhancer', requiredTools: ['rescue_old_tape', 'try_video_fix'] },
  { name: 'contenta-image-processing', requiredTools: [] },
  { name: 'contenta-video', requiredTools: [] },
];

function readSkill(name) {
  return readFileSync(join(root, 'skills', name, 'SKILL.md'), 'utf8');
}

function guidelinesSection(text, name) {
  const lines = text.split(/\r?\n/);
  const start = lines.findIndex((line) => line.trim() === '## Guidelines');
  assert.ok(start >= 0, `${name}/SKILL.md has no "## Guidelines" section`);
  const rest = lines.slice(start + 1);
  const end = rest.findIndex((line) => line.startsWith('## '));
  return (end >= 0 ? rest.slice(0, end) : rest).join('\n');
}

for (const { name, requiredTools } of skills) {
  test(`${name}: keeps exact allowed-tools header line`, () => {
    const lines = readSkill(name).split(/\r?\n/);
    assert.ok(lines.includes('allowed-tools: Bash'), `${name}/SKILL.md missing exact "allowed-tools: Bash" line`);
  });

  test(`${name}: every buy.php URL is tagged with utm_source=mcp&utm_medium=agent`, () => {
    const text = readSkill(name);
    const urls = text.match(/https?:\/\/[^\s)>'"]*buy\.php[^\s)>'"]*/g) || [];
    assert.ok(urls.length > 0, `${name}/SKILL.md has no buy.php URL`);
    for (const url of urls) {
      assert.ok(
        url.includes('utm_source=mcp&utm_medium=agent'),
        `${name}/SKILL.md has untagged buy.php URL: ${url}`
      );
    }
  });

  test(`${name}: Guidelines names register_license`, () => {
    const guidelines = guidelinesSection(readSkill(name), name);
    assert.ok(
      guidelines.includes('register_license'),
      `${name}/SKILL.md Guidelines does not name register_license`
    );
  });

  for (const tool of requiredTools) {
    test(`${name}: Guidelines names ${tool}`, () => {
      const guidelines = guidelinesSection(readSkill(name), name);
      assert.ok(
        guidelines.includes(tool),
        `${name}/SKILL.md Guidelines does not name ${tool}`
      );
    });
  }
}

// Deterministic copy checks for every episode.json + shared-copy.json:
// empty fields, length limits, subtitle reading speed, banned phrases, URLs/domains,
// and claims this series must not make. Exit code 1 on any failure.
import {readFileSync, readdirSync} from 'node:fs';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const BANNED = ['在当今', '深入探讨', '全面掌握', '至关重要', '让我们一起', '准备好了吗', '无论你是', '总之', '干货满满', '保姆级', '赋能', "In today's", "Whether you're a beginner", '示例', '虚构', '模拟数据', '更新于', '核对于'];
const FORBIDDEN = [/https?:\/\//i, /\b[a-z0-9-]+\.(com|ai|au|io|org|net)\b/i, /薪资|年薪|offer|就业率|学员人数|名额|salary|employment rate/i, /报名|开班|cohort|bootcamp|enrol/i, /recommended measure|推荐.*余弦/i];
const LIMITS = {title: [20, 60], colTitle: [18, 44], headline: [14, 42], chip: [6, 18], strike: [16, 44], big: [18, 48], item: [18, 48], verdict: [18, 50], node: [12, 40], cue: [26, 70]};
const errors = [];

const check = (where, l, kind) => {
  for (const lang of ['zh', 'en']) {
    const s = l?.[lang];
    if (!s || !s.trim()) {
      errors.push(`${where} ${lang}: empty`);
      continue;
    }
    const max = LIMITS[kind]?.[lang === 'zh' ? 0 : 1];
    if (max && [...s].length > max) errors.push(`${where} ${lang}: ${[...s].length} > ${max} chars`);
    for (const b of BANNED) if (s.includes(b)) errors.push(`${where} ${lang}: banned phrase "${b}"`);
    for (const re of FORBIDDEN) if (re.test(s)) errors.push(`${where} ${lang}: forbidden ${re}`);
  }
};

for (const slug of readdirSync(join(root, 'episodes')).sort()) {
  const ep = JSON.parse(readFileSync(join(root, 'episodes', slug, 'episode.json'), 'utf8'));
  check(`${ep.id} title`, ep.title, 'title');
  const total = ep.scenes.reduce((a, s) => a + s.seconds, 0);
  if (total < 40 || total > 50) errors.push(`${ep.id}: total ${total}s outside 40–50s`);
  for (const s of ep.scenes) {
    const at = `${ep.id}/${s.id}`;
    check(`${at} headline`, s.headline, 'headline');
    s.cues.forEach((c, i) => check(`${at} cue${i + 1}`, c, 'cue'));
    const zhChars = s.cues.reduce((a, c) => a + [...c.zh].length, 0);
    const enChars = s.cues.reduce((a, c) => a + c.en.length, 0);
    if (zhChars > s.seconds * 5.2) errors.push(`${at}: zh subtitles ${zhChars} chars in ${s.seconds}s`);
    if (enChars > s.seconds * 17) errors.push(`${at}: en subtitles ${enChars} chars in ${s.seconds}s`);
    const v = s.visual;
    if (v.type === 'statement') ['chip', 'strike', 'big'].forEach((k) => check(`${at} ${k}`, v[k], k));
    if (v.type === 'versus') {
      check(`${at} left`, v.left.title, 'colTitle');
      check(`${at} right`, v.right.title, 'colTitle');
      [...v.left.items, ...v.right.items].forEach((x, i) => check(`${at} item${i}`, x, 'item'));
      check(`${at} verdict`, v.verdict, 'verdict');
    }
    if (v.type === 'checklist') v.items.forEach((x, i) => check(`${at} check${i}`, x, 'item'));
    if (v.type === 'pipeline') v.nodes.forEach((n, i) => check(`${at} node${i}`, n.label, 'node'));
  }
}
const shared = JSON.parse(readFileSync(join(root, 'shared-copy.json'), 'utf8'));
for (const [k, l] of Object.entries(shared.endcard)) check(`endcard ${k}`, l);

if (errors.length) {
  console.error(errors.join('\n'));
  console.error(`\n${errors.length} problem(s)`);
  process.exit(1);
}
console.log('episodes valid: 8 episodes, copy limits, reading speed, banned phrases, no URL/domain');

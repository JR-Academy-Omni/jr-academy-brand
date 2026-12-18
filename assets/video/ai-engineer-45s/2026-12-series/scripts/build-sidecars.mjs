// Writes zh / en SRT subtitles and a plain transcript per episode, one entry per spoken line
// (scene cues and the end-card line), timed from episodes/<slug>/timing.json like the render.
import {mkdirSync, readFileSync, readdirSync, writeFileSync} from 'node:fs';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
const FPS = 30;
import {spokenLines} from './lines.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const ts = (frames) => {
  const ms = Math.round((frames / FPS) * 1000);
  const p = (n, w = 2) => String(n).padStart(w, '0');
  return `${p(Math.floor(ms / 3600000))}:${p(Math.floor(ms / 60000) % 60)}:${p(Math.floor(ms / 1000) % 60)},${p(ms % 1000, 3)}`;
};

for (const slug of readdirSync(join(root, 'episodes')).sort()) {
  const ep = JSON.parse(readFileSync(join(root, 'episodes', slug, 'episode.json'), 'utf8'));
  const timing = JSON.parse(readFileSync(join(root, 'episodes', slug, 'timing.json'), 'utf8'));
  const out = join(root, 'renders', slug);
  mkdirSync(out, {recursive: true});
  for (const lang of ['zh', 'en']) {
    const text = new Map(spokenLines(ep, lang).map((l) => [l.id, l.text]));
    const placed = timing[lang].scenes.flatMap((s) => s.lines.map((l) => ({...l, start: s.from + l.from, sceneEnd: s.from + s.frames})));
    const srt = placed.map((l, i) => {
      const end = Math.min(placed[i + 1]?.start ?? l.sceneEnd, l.start + l.frames + 12);
      return `${i + 1}\n${ts(l.start)} --> ${ts(end)}\n${text.get(l.id)}\n`;
    });
    writeFileSync(join(out, `${slug}.${lang}.srt`), srt.join('\n'));
    writeFileSync(join(out, `${slug}.${lang}.transcript.txt`), placed.map((l) => text.get(l.id)).join('\n') + '\n');
  }
  console.log('sidecars', slug);
}

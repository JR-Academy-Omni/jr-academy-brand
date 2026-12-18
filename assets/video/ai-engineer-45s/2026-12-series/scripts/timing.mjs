// Turns the measured voice lengths (episodes/<slug>/voice.json) into the frame timeline of each language:
// scene lengths, and where each spoken line starts. Writes episodes/<slug>/timing.json, which the Remotion
// compositions, the subtitles and the audio mix all read, so picture, captions and voice share one clock.
import {readFileSync, readdirSync, writeFileSync} from 'node:fs';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {spokenLines} from './lines.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const FPS = 30;
const LEAD = 6; // frames before the first line of a scene (the scene's entrance)
const GAP = 8; // frames between lines in one scene
const TAIL = 14; // frames after the last line, before the cut
const KEEP = 0.7; // a scene is never shorter than this share of its designed length, so its animation can land

for (const slug of readdirSync(join(root, 'episodes')).sort()) {
  const ep = JSON.parse(readFileSync(join(root, 'episodes', slug, 'episode.json'), 'utf8'));
  const voice = JSON.parse(readFileSync(join(root, 'episodes', slug, 'voice.json'), 'utf8'));
  const timing = {episode: ep.id};
  for (const lang of ['zh', 'en']) {
    const measured = new Map(voice.languages[lang].lines.map((l) => [l.id, l.seconds]));
    const lines = spokenLines(ep, lang);
    let from = 0;
    const scenes = ep.scenes.map((scene) => {
      const own = lines.filter((l) => l.sceneId === scene.id);
      let at = LEAD;
      const placed = own.map((l) => {
        if (!measured.has(l.id)) throw new Error(`${ep.id} ${lang}: no voice for ${l.id}; run scripts/voice.mjs`);
        const frames = Math.ceil(measured.get(l.id) * FPS);
        const line = {id: l.id, from: at, frames};
        at += frames + GAP;
        return line;
      });
      const spoken = at - GAP + TAIL;
      const frames = Math.max(spoken, Math.round(scene.seconds * FPS * KEEP));
      const out = {id: scene.id, from, frames, lines: placed};
      from += frames;
      return out;
    });
    timing[lang] = {frames: from, seconds: +(from / FPS).toFixed(3), scenes};
  }
  writeFileSync(join(root, 'episodes', slug, 'timing.json'), JSON.stringify(timing, null, 1) + '\n');
  console.log('timing', ep.id, `zh ${timing.zh.seconds}s`, `en ${timing.en.seconds}s`);
}

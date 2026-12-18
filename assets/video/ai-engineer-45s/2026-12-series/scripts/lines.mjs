// The spoken lines of an episode, in order: each scene's cues, then the end-card line from shared-copy.json.
// `text` is what the subtitles show; `say` is what the voice reads (only symbols are spelled out).
import {readFileSync} from 'node:fs';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';

const shared = JSON.parse(readFileSync(join(dirname(fileURLToPath(import.meta.url)), '../shared-copy.json'), 'utf8'));
const sayOf = (text) => text.replace(/@/g, ' at ');

export const spokenLines = (ep, lang) =>
  ep.scenes.flatMap((scene) => {
    const cues = scene.visual.type === 'endcard' ? [shared.endcard.voice] : scene.cues;
    return cues.map((cue, i) => ({id: `${scene.id}-${i}`, sceneId: scene.id, text: cue[lang], say: sayOf(cue[lang])}));
  });

import type {Episode, SharedCopy} from './types';
import p04 from '../episodes/2026-12-18-embedding-semantic-search/episode.json';
import p06 from '../episodes/2026-12-18-context-window-not-knowledge-base/episode.json';
import p07 from '../episodes/2026-12-18-rag-system-design/episode.json';
import p11 from '../episodes/2026-12-18-chunk-size/episode.json';
import p13 from '../episodes/2026-12-18-fine-tuning-vs-rag/episode.json';
import p16 from '../episodes/2026-12-18-structured-output-validation/episode.json';
import p19 from '../episodes/2026-12-18-rag-eval-two-stages/episode.json';
import p20 from '../episodes/2026-12-18-prompt-injection-guardrails/episode.json';
import shared from '../shared-copy.json';
import {FPS} from './theme';

/** A `rank` scene may reuse the points of the episode's earlier vector scene ("same-as-place"). */
const resolve = (raw: unknown): Episode => {
  const ep = raw as Episode;
  let lastPoints: unknown = null;
  for (const s of ep.scenes) {
    const v = s.visual as {type: string; points?: unknown; query?: unknown};
    if (v.type !== 'vectorSpace') continue;
    if (v.points === 'same-as-place') {
      v.points = lastPoints;
      if (!v.query) v.query = (ep.scenes.find((x) => (x.visual as {query?: unknown}).query)?.visual as {query?: unknown}).query;
    } else lastPoints = v.points;
  }
  return ep;
};

export const EPISODES: Episode[] = [p04, p06, p07, p11, p13, p16, p19, p20].map(resolve);
export const SHARED = shared as SharedCopy;
export const framesOf = (ep: Episode) => ep.scenes.reduce((a, s) => a + Math.round(s.seconds * FPS), 0);

import type {Episode, EpisodeTiming, Lang, SharedCopy} from './types';
import p04 from '../episodes/2026-12-18-embedding-semantic-search/episode.json';
import p06 from '../episodes/2026-12-18-context-window-not-knowledge-base/episode.json';
import p07 from '../episodes/2026-12-18-rag-system-design/episode.json';
import p11 from '../episodes/2026-12-18-chunk-size/episode.json';
import p13 from '../episodes/2026-12-18-fine-tuning-vs-rag/episode.json';
import p16 from '../episodes/2026-12-18-structured-output-validation/episode.json';
import p19 from '../episodes/2026-12-18-rag-eval-two-stages/episode.json';
import p20 from '../episodes/2026-12-18-prompt-injection-guardrails/episode.json';
import p04t from '../episodes/2026-12-18-embedding-semantic-search/timing.json';
import p06t from '../episodes/2026-12-18-context-window-not-knowledge-base/timing.json';
import p07t from '../episodes/2026-12-18-rag-system-design/timing.json';
import p11t from '../episodes/2026-12-18-chunk-size/timing.json';
import p13t from '../episodes/2026-12-18-fine-tuning-vs-rag/timing.json';
import p16t from '../episodes/2026-12-18-structured-output-validation/timing.json';
import p19t from '../episodes/2026-12-18-rag-eval-two-stages/timing.json';
import p20t from '../episodes/2026-12-18-prompt-injection-guardrails/timing.json';
import shared from '../shared-copy.json';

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
const TIMING: Record<string, EpisodeTiming> = Object.fromEntries(
  [p04t, p06t, p07t, p11t, p13t, p16t, p19t, p20t].map((t) => [t.episode, t as EpisodeTiming]),
);
/** The frame timeline of one language, measured from its voiceover (scripts/timing.mjs). */
export const timingOf = (ep: Episode, lang: Lang) => TIMING[ep.id][lang];
export const framesOf = (ep: Episode, lang: Lang) => timingOf(ep, lang).frames;

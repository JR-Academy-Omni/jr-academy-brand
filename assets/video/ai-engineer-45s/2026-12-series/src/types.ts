export type Lang = 'zh' | 'en';
export type L = {zh: string; en: string};
export type Accent = 'coral' | 'sky' | 'mint' | 'sunshine' | 'bubblegum';

export type VectorPoint = {label: L; angle: number; r: number; group: Accent};
export type Visual =
  | {type: 'statement'; chip: L; strike: L; big: L}
  | {
      type: 'vectorSpace';
      mode: 'place' | 'rank';
      points: VectorPoint[];
      query?: {label: L; angle: number; r: number};
      topK: number;
    }
  | {
      type: 'pipeline';
      nodes: {label: L}[];
      failAt?: number;
      probes?: {after: number; label: L}[];
    }
  | {
      type: 'slicer';
      span: [number, number];
      spanLabel?: L;
      rows: {label: L; cuts: number[]; verdict: 'ok' | 'bad'; note: L}[];
    }
  | {
      type: 'versus';
      left: {title: L; items: L[]};
      right: {title: L; items: L[]};
      verdict: L;
    }
  | {
      type: 'window';
      capacity: number;
      blocks: {label: L; size: number; kind: 'system' | 'history' | 'retrieved' | 'question' | 'answer'}[];
      overflowLabel: L;
    }
  | {type: 'gate'; gateLabel: L; items: {label: L; pass: boolean; reason: L}[]}
  | {type: 'checklist'; items: L[]}
  | {type: 'endcard'};

export type Emotion = 'tense' | 'sad' | 'curious' | 'shock' | 'hope' | 'drive' | 'climax' | 'warm';

export type Scene = {
  id: string;
  seconds: number;
  theme: 'canvas' | 'night';
  accent: Accent;
  intent: string;
  headline: L;
  cues: L[];
  visual: Visual;
  emotion: Emotion;
};

export type Episode = {
  id: string;
  slug: string;
  series: string;
  title: L;
  scenes: Scene[];
};

export type SharedCopy = {
  endcard: {headline: L; body: L; button: L; pointer: L; voice: L};
  seriesTag: L;
};

export type VisualProps<V> = {
  v: V;
  lang: Lang;
  frame: number;
  duration: number;
  dark: boolean;
  accent: Accent;
};

export type LineTiming = {id: string; from: number; frames: number};
export type SceneTiming = {id: string; from: number; frames: number; lines: LineTiming[]};
export type LangTiming = {frames: number; seconds: number; scenes: SceneTiming[]};
export type EpisodeTiming = {episode: string; zh: LangTiming; en: LangTiming};

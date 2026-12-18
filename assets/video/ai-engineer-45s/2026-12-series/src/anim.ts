import {Easing, interpolate, spring} from 'remotion';
import {FPS} from './theme';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

/** 0→1 progress between `start` and `start + len` frames, eased. */
export const prog = (frame: number, start: number, len: number) =>
  interpolate(frame, [start, start + Math.max(1, len)], [0, 1], {
    ...clamp,
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

export const pop = (frame: number, start: number) =>
  spring({frame: frame - start, fps: FPS, config: {damping: 14, stiffness: 160, mass: 0.7}});

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Short decaying horizontal shake used when a check blocks something. */
export const shake = (frame: number, start: number) => {
  const t = frame - start;
  if (t < 0 || t > 14) return 0;
  return Math.sin(t * 1.9) * 14 * (1 - t / 14);
};

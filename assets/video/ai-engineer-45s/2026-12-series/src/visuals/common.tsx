import React from 'react';
import {DEEP, FILL, FONT_BODY, FONT_HEAD, R, T} from '../theme';
import type {Accent} from '../types';

export const Pill: React.FC<{
  children: React.ReactNode;
  bg: string;
  color: string;
  size?: number;
  style?: React.CSSProperties;
}> = ({children, bg, color, size = 34, style}) => (
  <div
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 12,
      padding: `${size * 0.32}px ${size * 0.7}px`,
      borderRadius: R.pill,
      background: bg,
      color,
      fontFamily: FONT_BODY,
      fontWeight: 700,
      fontSize: size,
      lineHeight: 1.15,
      whiteSpace: 'nowrap',
      ...style,
    }}
  >
    {children}
  </div>
);

/** Round verdict mark: tick for pass, cross for block. Drawn with SVG strokes. */
export const Mark: React.FC<{ok: boolean; size?: number; t?: number}> = ({ok, size = 64, t = 1}) => {
  const color = ok ? FILL.mint : FILL.coral;
  const len = 60;
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" style={{flex: 'none'}}>
      <circle cx="32" cy="32" r="30" fill={color} />
      {ok ? (
        <path
          d="M18 33 L28 43 L47 22"
          stroke={T.pure}
          strokeWidth={7}
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={len}
          strokeDashoffset={len * (1 - t)}
        />
      ) : (
        <g stroke={T.pure} strokeWidth={7} strokeLinecap="round" strokeDasharray={len} strokeDashoffset={len * (1 - t)}>
          <path d="M21 21 L43 43" fill="none" />
          <path d="M43 21 L21 43" fill="none" />
        </g>
      )}
    </svg>
  );
};

export const textOn = (dark: boolean) => (dark ? T.onNight : T.ink);
export const mutedOn = (dark: boolean) => (dark ? T.onNightMuted : T.slate);
export const cardBg = (dark: boolean) => (dark ? T.night2 : T.pure);
export const cardLine = (dark: boolean) => (dark ? T.nightLine : T.hairline);
/** Accent text: deep tone on light ground, fill tone on night (fills never carry text on canvas). */
export const accentText = (a: Accent, dark: boolean) => (dark ? FILL[a] : DEEP[a]);

export const HEAD = FONT_HEAD;

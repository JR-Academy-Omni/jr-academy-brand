import React from 'react';
import {lerp, pop, prog, shake} from '../anim';
import {FILL, FONT_BODY, FONT_HEAD, FONT_MONO, R, SHADOW_CARD, T, WASH} from '../theme';
import type {Visual, VisualProps} from '../types';
import {Mark, Pill, cardBg, cardLine, textOn} from './common';

type V = Extract<Visual, {type: 'gate'}>;

const looksLikeCode = (s: string) => /^[{[]/.test(s.trim());

/** A check bar sweeps each row in turn; the row passes (mint) or is stopped (coral) with its reason. */
export const Gate: React.FC<VisualProps<V>> = ({v, lang, frame, duration, dark}) => {
  const zh = lang === 'zh';
  const n = v.items.length;
  const first = 14;
  const step = (duration * 0.74 - first) / n;
  return (
    <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 26}}>
      <div style={{opacity: prog(frame, 0, 8), display: 'flex', alignItems: 'center', gap: 18}}>
        <svg width={64} height={64} viewBox="0 0 64 64">
          <path d="M32 4 L56 14 V32 C56 46 45 56 32 60 C19 56 8 46 8 32 V14 Z" fill={FILL.sky} />
          <path d="M22 33 L29 40 L43 25" stroke={T.pure} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <div style={{fontFamily: FONT_HEAD, fontWeight: 800, fontSize: zh ? 50 : 42, color: textOn(dark)}}>{v.gateLabel[lang]}</div>
      </div>
      {v.items.map((it, i) => {
        const appear = pop(frame, 4 + i * 3);
        const scanStart = first + i * step;
        const scan = prog(frame, scanStart, step * 0.45);
        const decided = frame >= scanStart + step * 0.45;
        const verdictT = pop(frame, scanStart + step * 0.45);
        const dx = decided && !it.pass ? shake(frame, Math.round(scanStart + step * 0.45)) : 0;
        const border = decided ? (it.pass ? FILL.mint : FILL.coral) : cardLine(dark);
        const code = looksLikeCode(it.label[lang]);
        return (
          <div
            key={i}
            style={{
              position: 'relative',
              overflow: 'hidden',
              opacity: appear,
              transform: `translate(${dx}px, ${lerp(30, 0, appear)}px)`,
              background: decided ? (it.pass ? WASH.mint : WASH.coral) : cardBg(dark),
              border: `3px solid ${border}`,
              boxShadow: dark ? 'none' : SHADOW_CARD,
              borderRadius: R.feature,
              padding: '26px 30px',
              display: 'flex',
              alignItems: 'center',
              gap: 24,
            }}
          >
            {/* sweeping check bar */}
            {scan > 0 && scan < 1 ? (
              <div style={{position: 'absolute', top: 0, bottom: 0, left: `${scan * 100}%`, width: 14, background: FILL.sky, opacity: 0.85, borderRadius: R.pill}} />
            ) : null}
            <div style={{flex: 1, minWidth: 0}}>
              <div
                style={{
                  fontFamily: code ? FONT_MONO : FONT_BODY,
                  fontWeight: 700,
                  fontSize: code ? 31 : zh ? 42 : 36,
                  lineHeight: 1.3,
                  color: decided ? T.ink : textOn(dark),
                  wordBreak: 'break-all',
                }}
              >
                {it.label[lang]}
              </div>
              <div style={{height: decided ? 'auto' : 0, overflow: 'hidden', marginTop: decided ? 14 : 0, opacity: verdictT}}>
                <Pill bg={it.pass ? FILL.mint : FILL.coral} color={T.ink} size={30}>
                  {it.reason[lang]}
                </Pill>
              </div>
            </div>
            {decided ? <Mark ok={it.pass} size={72} t={prog(frame, scanStart + step * 0.45, 10)} /> : <div style={{width: 72}} />}
          </div>
        );
      })}
    </div>
  );
};

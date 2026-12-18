import React from 'react';
import {lerp, pop, prog} from '../anim';
import {DEEP, FONT_BODY, FONT_HEAD, GLOW, GRAD, R, T, WASH} from '../theme';
import type {Visual, VisualProps} from '../types';
import {Pill, accentText, mutedOn} from './common';

type V = Extract<Visual, {type: 'statement'}>;

/** Hook: the common belief is written, struck through, then replaced by the judgement. */
export const Statement: React.FC<VisualProps<V>> = ({v, lang, frame, duration, dark, accent}) => {
  const strikeAt = Math.round(duration * 0.28);
  const strikeT = prog(frame, strikeAt, 10);
  const bigIn = pop(frame, strikeAt + 8);
  const zh = lang === 'zh';
  return (
    <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 56, padding: '0 24px'}}>
      <div style={{opacity: prog(frame, 0, 8)}}>
        <Pill bg={WASH[accent]} color={DEEP[accent]} size={36}>
          {v.chip[lang]}
        </Pill>
      </div>
      <div style={{position: 'relative', alignSelf: 'flex-start', opacity: lerp(1, 0.45, strikeT)}}>
        <div
          style={{
            fontFamily: FONT_BODY,
            fontWeight: 700,
            fontSize: zh ? 64 : 54,
            lineHeight: 1.3,
            color: mutedOn(dark),
          }}
        >
          {v.strike[lang]}
        </div>
        <div
          style={{
            position: 'absolute',
            left: -8,
            top: '52%',
            height: 10,
            width: `calc(${strikeT * 100}% + 16px)`,
            borderRadius: R.pill,
            background: T.danger,
          }}
        />
      </div>
      <div
        style={{
          transform: `translateY(${lerp(60, 0, bigIn)}px) scale(${lerp(0.92, 1, bigIn)})`,
          opacity: bigIn,
          transformOrigin: 'left center',
          background: GRAD[accent],
          boxShadow: GLOW[accent],
          borderRadius: R.program,
          padding: '56px 56px 60px',
          color: accent === 'sunshine' ? T.ink : T.pure,
          fontFamily: FONT_HEAD,
          fontWeight: 800,
          fontSize: zh ? 92 : 74,
          lineHeight: 1.18,
          letterSpacing: zh ? 0 : -1,
        }}
      >
        {v.big[lang]}
      </div>
      <div style={{height: 8, width: 160, borderRadius: R.pill, background: accentText(accent, dark), opacity: bigIn}} />
    </div>
  );
};

import React from 'react';
import {lerp, pop, prog} from '../anim';
import {FONT_HEAD, R, SHADOW_CARD} from '../theme';
import type {Visual, VisualProps} from '../types';
import {Mark, cardBg, cardLine, textOn} from './common';

type V = Extract<Visual, {type: 'checklist'}>;

/** Items tick in one after another; each tick draws its stroke. */
export const Checklist: React.FC<VisualProps<V>> = ({v, lang, frame, duration, dark}) => {
  const zh = lang === 'zh';
  const step = Math.max(10, Math.floor((duration * 0.7) / Math.max(1, v.items.length)));
  return (
    <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', gap: 30, justifyContent: 'center'}}>
      {v.items.map((it, i) => {
        const s = 4 + i * step;
        const t = pop(frame, s);
        return (
          <div
            key={i}
            style={{
              opacity: t,
              transform: `translateY(${lerp(36, 0, t)}px)`,
              display: 'flex',
              alignItems: 'center',
              gap: 28,
              background: cardBg(dark),
              border: `2px solid ${cardLine(dark)}`,
              boxShadow: dark ? 'none' : SHADOW_CARD,
              borderRadius: R.feature,
              padding: '36px 36px',
            }}
          >
            <Mark ok size={76} t={prog(frame, s + 6, 10)} />
            <div style={{fontFamily: FONT_HEAD, fontWeight: 800, fontSize: zh ? 52 : 42, lineHeight: 1.28, color: textOn(dark)}}>{it[lang]}</div>
          </div>
        );
      })}
    </div>
  );
};

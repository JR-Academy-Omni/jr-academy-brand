import React from 'react';
import {lerp, pop, prog} from '../anim';
import {DEEP, FILL, FONT_BODY, FONT_HEAD, R, SHADOW_CARD, T, WASH} from '../theme';
import type {Accent, Visual, VisualProps} from '../types';
import {cardBg, cardLine, textOn} from './common';

type V = Extract<Visual, {type: 'versus'}>;
const OTHER: Record<Accent, Accent> = {coral: 'sky', sky: 'coral', mint: 'sunshine', sunshine: 'sky', bubblegum: 'mint'};

const Column: React.FC<{
  title: string;
  items: string[];
  a: Accent;
  frame: number;
  start: number;
  step: number;
  dark: boolean;
  zh: boolean;
}> = ({title, items, a, frame, start, step, dark, zh}) => {
  const head = pop(frame, start);
  return (
    <div style={{flex: 1, display: 'flex', flexDirection: 'column', gap: 22}}>
      <div
        style={{
          transform: `translateY(${lerp(40, 0, head)}px)`,
          opacity: head,
          background: dark ? FILL[a] : WASH[a],
          color: dark ? (a === 'sunshine' ? T.ink : T.ink) : DEEP[a],
          borderRadius: R.feature,
          padding: '30px 30px',
          fontFamily: FONT_HEAD,
          fontWeight: 800,
          fontSize: zh ? 50 : 42,
          lineHeight: 1.2,
          minHeight: 150,
          display: 'flex',
          alignItems: 'center',
        }}
      >
        {title}
      </div>
      {items.map((it, i) => {
        const t = pop(frame, start + step * (i + 1));
        return (
          <div
            key={i}
            style={{
              opacity: t,
              transform: `translateX(${lerp(-30, 0, t)}px)`,
              background: cardBg(dark),
              border: `2px solid ${cardLine(dark)}`,
              boxShadow: dark ? 'none' : SHADOW_CARD,
              borderRadius: R.card,
              padding: '26px 26px',
              display: 'flex',
              gap: 16,
              alignItems: 'flex-start',
            }}
          >
            <div style={{flex: 'none', width: 18, height: 18, marginTop: 16, borderRadius: R.pill, background: FILL[a]}} />
            <div style={{fontFamily: FONT_BODY, fontWeight: 700, fontSize: zh ? 44 : 36, lineHeight: 1.3, color: textOn(dark)}}>{it}</div>
          </div>
        );
      })}
    </div>
  );
};

/** Two columns build item by item, then the verdict bar rises underneath. */
export const Versus: React.FC<VisualProps<V>> = ({v, lang, frame, duration, dark, accent}) => {
  const zh = lang === 'zh';
  const n = Math.max(v.left.items.length, v.right.items.length);
  const step = Math.max(8, Math.floor((duration * 0.55) / (n + 1)));
  const verdictT = prog(frame, Math.round(duration * 0.62), 14);
  return (
    <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', gap: 36, justifyContent: 'center'}}>
      <div style={{display: 'flex', gap: 28, alignItems: 'stretch'}}>
        <Column title={v.left.title[lang]} items={v.left.items.map((x) => x[lang])} a={accent} frame={frame} start={0} step={step} dark={dark} zh={zh} />
        <Column title={v.right.title[lang]} items={v.right.items.map((x) => x[lang])} a={OTHER[accent]} frame={frame} start={Math.round(step / 2)} step={step} dark={dark} zh={zh} />
      </div>
      {v.verdict[lang] ? (
        <div
          style={{
            opacity: verdictT,
            transform: `translateY(${lerp(40, 0, verdictT)}px)`,
            background: dark ? T.onNight : T.night,
            color: dark ? T.ink : T.onNight,
            borderRadius: R.feature,
            padding: '30px 36px',
            fontFamily: FONT_HEAD,
            fontWeight: 800,
            fontSize: zh ? 48 : 40,
            lineHeight: 1.25,
          }}
        >
          {v.verdict[lang]}
        </div>
      ) : null}
    </div>
  );
};

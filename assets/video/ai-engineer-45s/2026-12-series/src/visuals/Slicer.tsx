import React from 'react';
import {lerp, pop, prog} from '../anim';
import {DEEP, FILL, FONT_BODY, FONT_HEAD, R, T, WASH} from '../theme';
import type {Visual, VisualProps} from '../types';
import {Mark, cardBg, mutedOn, textOn} from './common';

type V = Extract<Visual, {type: 'slicer'}>;
const DOC_W = 976;
const DOC_H = 150;

/** The same document is cut three ways; the highlighted definition shows what each cut does to it. */
export const Slicer: React.FC<VisualProps<V>> = ({v, lang, frame, duration, dark}) => {
  const zh = lang === 'zh';
  const per = duration / v.rows.length;
  const [s0, s1] = v.span;
  return (
    <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 40}}>
      {v.spanLabel ? (
        <div style={{display: 'flex', alignItems: 'center', gap: 14, opacity: prog(frame, 0, 8)}}>
          <div style={{width: 44, height: 28, borderRadius: 8, background: WASH.sky, border: `3px solid ${FILL.sky}`}} />
          <div style={{fontFamily: FONT_BODY, fontWeight: 700, fontSize: zh ? 36 : 30, color: mutedOn(dark)}}>{v.spanLabel[lang]}</div>
        </div>
      ) : null}
      {v.rows.map((row, ri) => {
        const r0 = ri * per;
        const appear = pop(frame, r0);
        const bounds = [0, ...row.cuts, 1];
        const cutT = (k: number) => prog(frame, r0 + 10 + k * Math.min(5, (per * 0.35) / Math.max(1, row.cuts.length)), 6);
        const sep = prog(frame, r0 + per * 0.45, 10);
        const verdictT = pop(frame, r0 + per * 0.55);
        const gapPx = 12 * sep;
        const n = bounds.length - 1;
        const usable = DOC_W - gapPx * (n - 1);
        return (
          <div key={ri} style={{opacity: appear, transform: `translateY(${lerp(40, 0, appear)}px)`}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 18, marginBottom: 16}}>
              <div style={{fontFamily: FONT_HEAD, fontWeight: 800, fontSize: zh ? 46 : 40, color: textOn(dark)}}>{row.label[lang]}</div>
              <div style={{opacity: verdictT, display: 'flex', alignItems: 'center', gap: 12}}>
                <Mark ok={row.verdict === 'ok'} size={52} t={verdictT} />
                <div style={{fontFamily: FONT_BODY, fontWeight: 700, fontSize: zh ? 36 : 30, color: row.verdict === 'ok' ? FILL.mint : FILL.coral}}>{row.note[lang]}</div>
              </div>
            </div>
            <div style={{position: 'relative', height: DOC_H}}>
              {bounds.slice(0, -1).map((b0, ci) => {
                const b1 = bounds[ci + 1];
                const x = b0 * usable + ci * gapPx;
                const w = (b1 - b0) * usable;
                // Portion of the definition span inside this chunk, in chunk-local px.
                const o0 = Math.max(s0, b0);
                const o1 = Math.min(s1, b1);
                const holdsWhole = s0 >= b0 && s1 <= b1;
                const bad = row.verdict === 'bad' && sep > 0.5 && o1 > o0 && !holdsWhole;
                return (
                  <div
                    key={ci}
                    style={{
                      position: 'absolute',
                      left: x,
                      top: 0,
                      width: w,
                      height: DOC_H,
                      background: cardBg(dark),
                      borderRadius: R.tile,
                      overflow: 'hidden',
                      border: `3px solid ${bad ? FILL.coral : dark ? T.nightLine : T.hairline}`,
                      transform: `translateY(${ci % 2 === 1 ? sep * 10 : 0}px)`,
                    }}
                  >
                    {/* text lines */}
                    {[0, 1, 2, 3].map((li) => (
                      <div key={li} style={{position: 'absolute', left: 14 - x, width: DOC_W - 28, top: 22 + li * 30, height: 10, borderRadius: R.pill, background: dark ? T.nightLine : T.hairline}} />
                    ))}
                    {o1 > o0 ? (
                      <div
                        style={{
                          position: 'absolute',
                          top: 12,
                          bottom: 12,
                          left: (o0 - b0) * usable,
                          width: (o1 - o0) * usable,
                          background: bad ? WASH.coral : WASH.sky,
                          border: `3px solid ${bad ? FILL.coral : FILL.sky}`,
                          borderRadius: 12,
                          opacity: 0.95,
                        }}
                      />
                    ) : null}
                  </div>
                );
              })}
              {/* scissor lines before separation */}
              {row.cuts.map((c, k) => (
                <div key={`c${k}`} style={{position: 'absolute', left: c * DOC_W - 3, top: -14, width: 6, height: (DOC_H + 28) * cutT(k), background: DEEP.coral, borderRadius: R.pill, opacity: 1 - sep}} />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};

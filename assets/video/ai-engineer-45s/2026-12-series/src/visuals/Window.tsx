import React from 'react';
import {lerp, pop, prog} from '../anim';
import {DEEP, FILL, FONT_BODY, FONT_MONO, R, STAGE, T, WASH} from '../theme';
import type {Accent, Visual, VisualProps} from '../types';
import {Pill, textOn} from './common';

type V = Extract<Visual, {type: 'window'}>;
const KIND: Record<V['blocks'][number]['kind'], Accent> = {
  system: 'sunshine',
  history: 'bubblegum',
  retrieved: 'sky',
  question: 'coral',
  answer: 'mint',
};

/**
 * A fixed-height window fills from the bottom, one block per item packed into the request.
 * Once the total passes capacity, the oldest history block is pushed out of the top.
 */
export const Window: React.FC<VisualProps<V>> = ({v, lang, frame, duration, dark}) => {
  const zh = lang === 'zh';
  const boxH = STAGE.bottom - STAGE.top - 120;
  const boxW = 640;
  const unit = boxH / v.capacity;
  const total = v.blocks.reduce((a, b) => a + b.size, 0);
  const over = total - v.capacity;
  const evictIdx = v.blocks.findIndex((b) => b.kind === 'history');
  const step = (duration * 0.55) / v.blocks.length;
  const evictAt = 8 + v.blocks.length * step + 6;
  const evict = over > 0 ? prog(frame, evictAt, 16) : 0;
  const filled = v.blocks.reduce((acc, b, i) => acc + b.size * pop(frame, 8 + i * step), 0) - (over > 0 ? v.blocks[evictIdx].size * evict : 0);
  const pct = Math.round((filled / v.capacity) * 100);

  let y = boxH; // stack from the bottom
  const placed = v.blocks.map((b, i) => {
    const h = b.size * unit;
    const top = y - h;
    y -= h;
    return {b, i, h, top};
  });
  // After eviction the blocks above the evicted one fall down by its height.
  const fall = over > 0 ? v.blocks[evictIdx].size * unit * evict : 0;

  return (
    <div style={{position: 'absolute', inset: 0}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 0, display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
        <Pill bg={dark ? T.night2 : WASH.sky} color={dark ? T.onNight : DEEP.sky} size={32}>
          Context window
        </Pill>
        <div style={{fontFamily: FONT_MONO, fontWeight: 700, fontSize: 56, color: pct > 100 ? FILL.coral : textOn(dark)}}>{Math.min(pct, 130)}%</div>
      </div>
      <div
        style={{
          position: 'absolute',
          left: (STAGE.right - STAGE.left - boxW) / 2,
          top: 110,
          width: boxW,
          height: boxH,
          borderRadius: R.feature,
          border: `4px solid ${dark ? T.onNightMuted : T.slate}`,
          boxSizing: 'content-box',
        }}
      >
        {placed.map(({b, i, h, top}) => {
          const t = pop(frame, 8 + i * step);
          const isEvicted = i === evictIdx && over > 0;
          const above = i > evictIdx && over > 0;
          const a = KIND[b.kind];
          const dropFrom = -260;
          const yPos = lerp(dropFrom, top, t) + (above ? fall : 0);
          const dx = isEvicted ? evict * -(boxW + 120) : 0;
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: 10 + dx,
                width: boxW - 20,
                top: yPos + 3,
                height: h - 6,
                opacity: t * (isEvicted ? 1 - evict * 0.6 : 1),
                borderRadius: R.tile,
                background: isEvicted && evict > 0 ? WASH.coral : dark ? FILL[a] : WASH[a],
                border: `3px solid ${isEvicted && evict > 0 ? FILL.coral : FILL[a]}`,
                display: 'flex',
                alignItems: 'center',
                padding: '0 26px',
                boxSizing: 'border-box',
                overflow: 'hidden',
                fontFamily: FONT_BODY,
                fontWeight: 700,
                fontSize: zh ? 38 : 32,
                color: dark && !(isEvicted && evict > 0) ? T.ink : DEEP[isEvicted && evict > 0 ? 'coral' : a],
              }}
            >
              {b.label[lang]}
            </div>
          );
        })}
      </div>
      {over > 0 ? (
        <div style={{position: 'absolute', left: 0, right: 0, bottom: -10, display: 'flex', justifyContent: 'center', opacity: prog(frame, evictAt + 4, 10)}}>
          <Pill bg={FILL.coral} color={T.ink} size={34}>
            {v.overflowLabel[lang]}
          </Pill>
        </div>
      ) : null}
    </div>
  );
};

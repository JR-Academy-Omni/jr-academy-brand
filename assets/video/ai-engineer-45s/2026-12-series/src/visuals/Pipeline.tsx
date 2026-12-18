import React from 'react';
import {lerp, pop, prog, shake} from '../anim';
import {DEEP, FILL, FONT_HEAD, FONT_MONO, GLOW, GRAD, R, SHADOW_CARD, STAGE, T, WASH} from '../theme';
import type {Visual, VisualProps} from '../types';
import {Mark, Pill, cardBg, cardLine, mutedOn, textOn} from './common';

type V = Extract<Visual, {type: 'pipeline'}>;

/**
 * Vertical chain. A packet travels node to node; each node lights up when the packet
 * arrives. `failAt` turns that node into the visible failure; `probes` attach a measurement
 * tag to the link after a node once the packet has passed it.
 */
export const Pipeline: React.FC<VisualProps<V>> = ({v, lang, frame, duration, dark, accent}) => {
  const zh = lang === 'zh';
  const n = v.nodes.length;
  const stageH = STAGE.bottom - STAGE.top;
  const nodeH = n >= 5 ? 116 : 136;
  const gap = Math.min(120, (stageH - n * nodeH) / Math.max(1, n - 1));
  const totalH = n * nodeH + (n - 1) * gap;
  const top0 = (stageH - totalH) / 2;
  const hasProbes = (v.probes ?? []).length > 0;
  const nodeW = hasProbes ? 560 : 820;
  const nodeX = hasProbes ? 0 : (STAGE.right - STAGE.left - nodeW) / 2;

  const start = 6;
  const seg = (duration * 0.72) / n;
  const arrive = (i: number) => start + i * seg;
  // Packet position measured in "node units": 0 = first node centre, n-1 = last.
  const pos = Math.min(n - 1, Math.max(0, (frame - start) / seg));
  const yOf = (i: number) => top0 + i * (nodeH + gap) + nodeH / 2;
  const packetY = lerp(yOf(Math.floor(pos)), yOf(Math.min(n - 1, Math.floor(pos) + 1)), pos - Math.floor(pos));
  const travelling = frame >= start && pos < n - 1;
  const activeSeg = Math.floor(pos);

  return (
    <div style={{position: 'absolute', inset: 0}}>
      {/* links */}
      {v.nodes.slice(0, -1).map((_, i) => {
        const y1 = yOf(i) + nodeH / 2;
        const y2 = yOf(i + 1) - nodeH / 2;
        const flowing = travelling && activeSeg === i;
        const done = pos >= i + 1;
        return (
          <svg key={`l${i}`} style={{position: 'absolute', left: nodeX + nodeW / 2 - 6, top: y1}} width={12} height={Math.max(1, y2 - y1)}>
            <line
              x1={6}
              x2={6}
              y1={0}
              y2={y2 - y1}
              stroke={done || flowing ? FILL[accent] : dark ? T.nightLine : T.hairline}
              strokeWidth={6}
              strokeLinecap="round"
              strokeDasharray={flowing ? '14 12' : undefined}
              strokeDashoffset={flowing ? -frame * 2.4 : 0}
            />
          </svg>
        );
      })}
      {/* nodes */}
      {v.nodes.map((node, i) => {
        const appear = pop(frame, i * 3);
        const reached = frame >= arrive(i);
        const failed = v.failAt === i && reached;
        const lit = pop(frame, arrive(i));
        const dx = failed ? shake(frame, Math.round(arrive(i))) : 0;
        const bg = failed ? WASH.coral : reached ? (dark ? FILL[accent] : WASH[accent]) : cardBg(dark);
        const color = failed ? DEEP.coral : reached ? (dark ? T.ink : DEEP[accent]) : textOn(dark);
        return (
          <div
            key={`n${i}`}
            style={{
              position: 'absolute',
              left: nodeX + dx,
              top: yOf(i) - nodeH / 2,
              width: nodeW,
              height: nodeH,
              opacity: appear,
              transform: `scale(${reached ? lerp(1, 1.04, lit) - (lit > 0.99 ? 0.04 : 0) : lerp(0.94, 1, appear)})`,
              background: bg,
              border: `3px solid ${failed ? FILL.coral : reached ? FILL[accent] : cardLine(dark)}`,
              boxShadow: reached && !failed ? GLOW[accent] : dark ? 'none' : SHADOW_CARD,
              borderRadius: R.feature,
              display: 'flex',
              alignItems: 'center',
              gap: 24,
              padding: '0 32px',
              boxSizing: 'border-box',
            }}
          >
            <div style={{flex: 'none', fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: reached ? color : mutedOn(dark), width: 48}}>
              {String(i + 1).padStart(2, '0')}
            </div>
            <div style={{flex: 1, fontFamily: FONT_HEAD, fontWeight: 800, fontSize: zh ? (nodeW < 600 ? 42 : 48) : nodeW < 600 ? 34 : 40, lineHeight: 1.2, color}}>
              {node.label[lang]}
            </div>
            {failed ? <Mark ok={false} size={64} t={prog(frame, arrive(i), 10)} /> : null}
          </div>
        );
      })}
      {/* packet */}
      {frame >= start ? (
        <div
          style={{
            position: 'absolute',
            left: nodeX + nodeW / 2 - 22,
            top: packetY - 22,
            width: 44,
            height: 44,
            borderRadius: R.pill,
            background: GRAD[accent],
            boxShadow: GLOW[accent],
            border: `5px solid ${dark ? T.night : T.pure}`,
            opacity: pos >= n - 1 ? 1 - prog(frame, arrive(n - 1), 8) : 1,
          }}
        />
      ) : null}
      {/* probes */}
      {(v.probes ?? []).map((p, k) => {
        const t = pop(frame, arrive(p.after) + seg * 0.5);
        const y = (yOf(p.after) + yOf(p.after + 1)) / 2;
        return (
          <div key={`p${k}`} style={{position: 'absolute', left: nodeW + 40, top: y - 60, width: STAGE.right - STAGE.left - nodeW - 40, opacity: t, transform: `translateX(${lerp(40, 0, t)}px)`}}>
            <svg width={60} height={8} style={{position: 'absolute', left: -60 + 8, top: 56}}>
              <line x1={0} x2={60} y1={4} y2={4} stroke={FILL.sky} strokeWidth={6} strokeLinecap="round" />
            </svg>
            <div
              style={{
                background: dark ? T.night2 : T.pure,
                border: `3px solid ${FILL.sky}`,
                borderRadius: R.card,
                padding: '18px 22px',
                fontFamily: FONT_HEAD,
                fontWeight: 800,
                fontSize: zh ? 36 : 32,
                lineHeight: 1.25,
                color: textOn(dark),
              }}
            >
              <Pill bg={WASH.sky} color={DEEP.sky} size={28} style={{marginBottom: 10}}>
                {lang === 'zh' ? `测这一段` : 'Measure here'}
              </Pill>
              <div>{p.label[lang]}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

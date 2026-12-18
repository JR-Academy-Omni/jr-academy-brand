import React from 'react';
import {lerp, pop, prog} from '../anim';
import {DEEP, FILL, FONT_BODY, FONT_MONO, R, STAGE, T} from '../theme';
import type {Visual, VisualProps} from '../types';
import {Pill} from './common';

type V = Extract<Visual, {type: 'vectorSpace'}>;

const W = STAGE.right - STAGE.left;
const OX = W / 2;
const OY = STAGE.bottom - STAGE.top - 40;
const RMAX = 470;
const tip = (angle: number, r: number) => {
  const a = (angle * Math.PI) / 180;
  return {x: OX + Math.cos(a) * r * RMAX, y: OY - Math.sin(a) * r * RMAX};
};

const Arrow: React.FC<{angle: number; r: number; color: string; width: number; t: number; opacity?: number}> = ({angle, r, color, width, t, opacity = 1}) => {
  const p = tip(angle, r * t);
  const a = (angle * Math.PI) / 180;
  const head = 26;
  const hx = (d: number) => p.x - Math.cos(a + d) * head;
  const hy = (d: number) => p.y + Math.sin(a + d) * head;
  return (
    <g opacity={opacity}>
      <line x1={OX} y1={OY} x2={p.x} y2={p.y} stroke={color} strokeWidth={width} strokeLinecap="round" />
      {t > 0.2 ? <path d={`M${p.x} ${p.y} L${hx(0.45)} ${hy(0.45)} L${hx(-0.45)} ${hy(-0.45)} Z`} fill={color} /> : null}
    </g>
  );
};

/**
 * Sentences become arrows from one origin. `place`: arrows grow in, same-meaning pairs point
 * the same way. `rank`: the query arrow sweeps the arcs to each arrow; the smallest angles rank first
 * (cosine similarity compares direction).
 */
export const VectorSpace: React.FC<VisualProps<V>> = ({v, lang, frame, duration}) => {
  const zh = lang === 'zh';
  const q = v.query;
  const rankMode = v.mode === 'rank';
  const order = q
    ? v.points.map((p, i) => ({i, d: Math.abs(p.angle - q.angle)})).sort((a, b) => a.d - b.d).map((x) => x.i)
    : [];
  const rankOf = (i: number) => order.indexOf(i);
  const qT = rankMode ? 1 : prog(frame, duration * 0.62, 16);
  const rankStart = 10;
  const rankStep = (duration * 0.6) / Math.max(1, v.points.length);

  return (
    <div style={{position: 'absolute', inset: 0}}>
      <svg width={W} height={STAGE.bottom - STAGE.top} style={{position: 'absolute', left: 0, top: 0}}>
        <path d={`M${OX - RMAX - 20} ${OY} A ${RMAX + 20} ${RMAX + 20} 0 0 1 ${OX + RMAX + 20} ${OY}`} stroke={T.nightLine} strokeWidth={3} fill="none" strokeDasharray="4 14" />
        <line x1={OX - RMAX - 40} x2={OX + RMAX + 40} y1={OY} y2={OY} stroke={T.nightLine} strokeWidth={3} />
        {v.points.map((p, i) => {
          const t = rankMode ? 1 : prog(frame, 6 + i * 10, 18);
          const rk = rankOf(i);
          const hit = rankMode && rk < v.topK && frame >= rankStart + rk * rankStep;
          const dim = rankMode && rk >= v.topK && frame >= rankStart + v.topK * rankStep;
          return <Arrow key={i} angle={p.angle} r={p.r} color={FILL[p.group]} width={hit ? 12 : 8} t={t} opacity={dim ? 0.3 : 1} />;
        })}
        {q ? (
          <>
            {rankMode
              ? order.slice(0, v.topK).map((pi, k) => {
                  const p = v.points[pi];
                  const t = prog(frame, rankStart + k * rankStep, 10);
                  const a0 = Math.min(p.angle, q.angle);
                  const a1 = Math.max(p.angle, q.angle);
                  const rr = 150 + k * 40;
                  const s = tip(a0, rr / RMAX);
                  const e = tip(lerp(a0, a1, t), rr / RMAX);
                  return <path key={pi} d={`M${s.x} ${s.y} A ${rr} ${rr} 0 0 0 ${e.x} ${e.y}`} stroke={FILL.sunshine} strokeWidth={6} fill="none" />;
                })
              : null}
            <Arrow angle={q.angle} r={q.r} color={T.onNight} width={10} t={qT} />
          </>
        ) : null}
        <circle cx={OX} cy={OY} r={12} fill={T.onNight} />
      </svg>
      {v.points.map((p, i) => {
        const t = rankMode ? 1 : pop(frame, 14 + i * 10);
        const pt = tip(p.angle, p.r);
        const rk = rankOf(i);
        const hit = rankMode && rk < v.topK && frame >= rankStart + rk * rankStep;
        const dim = rankMode && rk >= v.topK && frame >= rankStart + v.topK * rankStep;
        const labelW = zh ? 330 : 360;
        // Label sits just beyond the arrowhead, along the arrow's own direction.
        const rad = (p.angle * Math.PI) / 180;
        const cx = pt.x + Math.cos(rad) * 90;
        const cy = pt.y - Math.sin(rad) * 60;
        const left = Math.min(W - labelW, Math.max(0, cx - labelW / 2));
        return (
          <div key={i} style={{position: 'absolute', left, top: cy - 34, width: labelW, display: 'flex', justifyContent: 'center', opacity: t * (dim ? 0.35 : 1)}}>
            <div
              style={{
                position: 'relative',
                background: hit ? FILL[p.group] : T.night2,
                border: `3px solid ${FILL[p.group]}`,
                color: hit ? T.ink : T.onNight,
                borderRadius: R.card,
                padding: '12px 20px',
                fontFamily: FONT_BODY,
                fontWeight: 700,
                fontSize: zh ? 34 : 28,
                lineHeight: 1.2,
                textAlign: 'center',
              }}
            >
              {p.label[lang]}
              {hit ? (
                <div style={{position: 'absolute', right: -22, top: -26, width: 52, height: 52, borderRadius: R.pill, background: FILL.sunshine, color: T.ink, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30}}>
                  {rk + 1}
                </div>
              ) : null}
            </div>
          </div>
        );
      })}
      {q ? (
        <div style={{position: 'absolute', left: 0, right: 0, top: 0, display: 'flex', justifyContent: 'center', opacity: qT}}>
          <Pill bg={T.onNight} color={T.ink} size={zh ? 38 : 32}>
            <span style={{fontFamily: FONT_MONO, fontWeight: 700, color: DEEP.coral}}>query</span>
            {q.label[lang]}
          </Pill>
        </div>
      ) : null}
    </div>
  );
};

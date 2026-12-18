import React from 'react';
import {Img, staticFile} from 'remotion';
import {lerp, pop, prog} from '../anim';
import {FONT_BODY, FONT_HEAD, GLOW, R, T} from '../theme';
import type {Lang, SharedCopy} from '../types';

/** Night end card: the episode's bridge line, then the shared free sign-up call. No URL on screen. */
export const EndCard: React.FC<{lang: Lang; frame: number; bridge: string; copy: SharedCopy['endcard']}> = ({lang, frame, bridge, copy}) => {
  const zh = lang === 'zh';
  const a = pop(frame, 0);
  const b = pop(frame, 8);
  const c = pop(frame, 16);
  return (
    <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 44, textAlign: 'center', padding: '0 40px'}}>
      <Img src={staticFile(zh ? 'brand/logo-zh-white.png' : 'brand/logo-en-white.svg')} style={{height: zh ? 120 : 96, opacity: a}} />
      <div style={{fontFamily: FONT_BODY, fontWeight: 700, fontSize: zh ? 44 : 38, color: T.onNightMuted, opacity: a, transform: `translateY(${lerp(30, 0, a)}px)`}}>{bridge}</div>
      <div style={{fontFamily: FONT_HEAD, fontWeight: 800, fontSize: zh ? 72 : 64, lineHeight: 1.15, color: T.onNight, opacity: b, transform: `translateY(${lerp(40, 0, b)}px)`}}>{copy.headline[lang]}</div>
      <div style={{fontFamily: FONT_BODY, fontWeight: 500, fontSize: zh ? 44 : 38, lineHeight: 1.4, color: T.onNight, opacity: b, maxWidth: 900}}>{copy.body[lang]}</div>
      <div
        style={{
          opacity: c,
          transform: `scale(${lerp(0.9, 1, c)})`,
          background: '#ff7a66' /* --jc-primary */,
          color: '#ffffff' /* --jc-on-primary */,
          boxShadow: GLOW.coral,
          borderRadius: R.pill,
          padding: '30px 84px',
          fontFamily: FONT_HEAD,
          fontWeight: 800,
          fontSize: zh ? 60 : 52,
        }}
      >
        {copy.button[lang]}
      </div>
      <div style={{fontFamily: FONT_BODY, fontWeight: 700, fontSize: zh ? 40 : 34, color: T.onNightMuted, opacity: prog(frame, 22, 10)}}>{copy.pointer[lang]}</div>
    </div>
  );
};

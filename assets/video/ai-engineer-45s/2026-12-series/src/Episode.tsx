import React from 'react';
import {AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {lerp, pop, prog} from './anim';
import {EPISODES, SHARED, timingOf} from './episodes';
import {CAPTION_BOTTOM, DEEP, DOTS, DOTS_NIGHT, FILL, FONT_BODY, FONT_HEAD, FONT_MONO, R, STAGE, T, WASH} from './theme';
import type {Episode, Lang, Scene, SceneTiming} from './types';
import {Checklist} from './visuals/Checklist';
import {EndCard} from './visuals/EndCard';
import {Gate} from './visuals/Gate';
import {Pipeline} from './visuals/Pipeline';
import {Slicer} from './visuals/Slicer';
import {Statement} from './visuals/Statement';
import {VectorSpace} from './visuals/VectorSpace';
import {Versus} from './visuals/Versus';
import {Window} from './visuals/Window';

export type EpisodeProps = {episodeId: string; lang: Lang};

const VisualSwitch: React.FC<{scene: Scene; lang: Lang; frame: number; duration: number}> = ({scene, lang, frame, duration}) => {
  const common = {lang, frame, duration, dark: scene.theme === 'night', accent: scene.accent};
  const v = scene.visual;
  switch (v.type) {
    case 'statement':
      return <Statement v={v} {...common} />;
    case 'vectorSpace':
      return <VectorSpace v={v} {...common} />;
    case 'pipeline':
      return <Pipeline v={v} {...common} />;
    case 'slicer':
      return <Slicer v={v} {...common} />;
    case 'versus':
      return <Versus v={v} {...common} />;
    case 'window':
      return <Window v={v} {...common} />;
    case 'gate':
      return <Gate v={v} {...common} />;
    case 'checklist':
      return <Checklist v={v} {...common} />;
    case 'endcard':
      return null;
  }
};

const Header: React.FC<{ep: Episode; lang: Lang; dark: boolean}> = ({ep, lang, dark}) => (
  <div style={{position: 'absolute', left: 52, right: 52, top: 56, display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
      <Img src={staticFile('brand/jr-box.svg')} style={{width: 56, height: 56}} />
      <div style={{fontFamily: FONT_BODY, fontWeight: 700, fontSize: 32, color: dark ? T.onNight : T.ink}}>{SHARED.seriesTag[lang]}</div>
    </div>
    <div style={{fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: dark ? T.onNightMuted : T.slate, padding: '8px 20px', borderRadius: R.pill, border: `2px solid ${dark ? T.nightLine : T.hairline}`}}>
      {ep.id}
    </div>
  </div>
);

/** One caption per spoken line, switched when that line starts (timing from the measured voice). */
const Captions: React.FC<{scene: Scene; timing: SceneTiming; lang: Lang; frame: number}> = ({scene, timing, lang, frame}) => {
  const n = scene.cues.length;
  if (!n) return null;
  let idx = 0;
  timing.lines.forEach((l, i) => {
    if (i < n && frame >= l.from) idx = i;
  });
  const cue = scene.cues[idx];
  const local = idx === 0 ? frame : frame - timing.lines[idx].from;
  const t = prog(local, 0, 5);
  const zh = lang === 'zh';
  return (
    <div style={{position: 'absolute', left: 52, right: 52, bottom: CAPTION_BOTTOM, display: 'flex', justifyContent: 'center'}}>
      <div
        style={{
          opacity: t,
          transform: `translateY(${lerp(12, 0, t)}px)`,
          background: T.night,
          border: `2px solid ${T.nightLine}`,
          borderRadius: R.card,
          padding: zh ? '22px 34px 24px' : '24px 34px',
          textAlign: 'center',
          maxWidth: 976,
        }}
      >
        <div style={{fontFamily: FONT_BODY, fontWeight: 700, fontSize: zh ? 52 : 44, lineHeight: 1.32, color: T.onNight}}>{cue[lang]}</div>
        {zh ? <div style={{marginTop: 10, fontFamily: FONT_BODY, fontWeight: 500, fontSize: 32, lineHeight: 1.3, color: T.onNightMuted}}>{cue.en}</div> : null}
      </div>
    </div>
  );
};

const SceneView: React.FC<{ep: Episode; scene: Scene; timing: SceneTiming; lang: Lang; duration: number}> = ({ep, scene, timing, lang, duration}) => {
  const frame = useCurrentFrame();
  const dark = scene.theme === 'night';
  const zh = lang === 'zh';
  const enter = prog(frame, 0, 8);
  const head = pop(frame, 2);
  const isEnd = scene.visual.type === 'endcard';
  return (
    <AbsoluteFill style={{background: dark ? T.night : T.canvas}}>
      <AbsoluteFill style={{background: dark ? DOTS_NIGHT : DOTS, opacity: 0.9}} />
      {!dark ? <div style={{position: 'absolute', right: -220, top: -180, width: 620, height: 620, borderRadius: R.pill, background: WASH[scene.accent]}} /> : null}
      <AbsoluteFill style={{opacity: enter, transform: `translateY(${lerp(24, 0, enter)}px)`}}>
        <Header ep={ep} lang={lang} dark={dark} />
        {isEnd ? (
          <EndCard lang={lang} frame={frame} bridge={scene.headline[lang]} copy={SHARED.endcard} />
        ) : (
          <>
            <div style={{position: 'absolute', left: 52, right: 52, top: 168, height: 250, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', gap: 18}}>
              <div style={{width: 88, height: 10, borderRadius: R.pill, background: dark ? FILL[scene.accent] : DEEP[scene.accent], opacity: head}} />
              <div
                style={{
                  opacity: head,
                  transform: `translateY(${lerp(30, 0, head)}px)`,
                  fontFamily: FONT_HEAD,
                  fontWeight: 800,
                  fontSize: zh ? 80 : 64,
                  lineHeight: 1.12,
                  letterSpacing: zh ? 0 : -1,
                  color: dark ? T.onNight : T.ink,
                }}
              >
                {scene.headline[lang]}
              </div>
            </div>
            <div style={{position: 'absolute', left: STAGE.left, top: STAGE.top, width: STAGE.right - STAGE.left, height: STAGE.bottom - STAGE.top}}>
              <VisualSwitch scene={scene} lang={lang} frame={frame} duration={duration} />
            </div>
          </>
        )}
      </AbsoluteFill>
      <Captions scene={scene} timing={timing} lang={lang} frame={frame} />
    </AbsoluteFill>
  );
};

const Progress: React.FC<{total: number}> = ({total}) => {
  const frame = useCurrentFrame();
  return <div style={{position: 'absolute', left: 0, top: 0, height: 8, width: `${(frame / total) * 100}%`, background: FILL.coral}} />;
};

export const EpisodeVideo: React.FC<EpisodeProps> = ({episodeId, lang}) => {
  const ep = EPISODES.find((e) => e.id === episodeId);
  if (!ep) throw new Error(`Unknown episode ${episodeId}`);
  const timing = timingOf(ep, lang);
  return (
    <AbsoluteFill style={{background: T.canvas}}>
      {ep.scenes.map((scene, i) => {
        const st = timing.scenes[i];
        if (st.id !== scene.id) throw new Error(`${ep.id}: timing.json is stale (scene ${scene.id}); run scripts/timing.mjs`);
        return (
          <Sequence key={scene.id} from={st.from} durationInFrames={st.frames} name={scene.id}>
            <SceneView ep={ep} scene={scene} timing={st} lang={lang} duration={st.frames} />
          </Sequence>
        );
      })}
      <Progress total={timing.frames} />
    </AbsoluteFill>
  );
};

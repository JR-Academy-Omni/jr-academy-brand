// Builds the two masters of every episode and language from ONE silent video render:
//   <slug>.<lang>.mp4         voice + background music (music ducked under the voice)
//   <slug>.<lang>.no-bgm.mp4  voice only
// The picture is copied (-c:v copy) from <slug>.<lang>.picture.mp4, so both masters share the same video stream.
// Music: emotion-score-synth (pure code synthesis, no samples, no music API), segments from each scene's
// `emotion` in episode.json, on the voice timeline. Loudness: about -14 LUFS, true peak at most -1.5 dBTP.
// Usage: node scripts/mix.mjs [P04 P06 ...]
import {execFileSync, spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {mkdirSync, readFileSync, readdirSync, writeFileSync} from 'node:fs';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const skill = join(root, '../../../../../.claude/skills/emotion-score-synth/scripts');
const only = process.argv.slice(2);
const FPS = 30;
const run = (cmd, a) => execFileSync(cmd, a, {encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 1 << 26});
const ffmpegErr = (a) => {
  try {
    return execFileSync('ffmpeg', a, {encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 1 << 26});
  } catch (e) {
    throw new Error(`ffmpeg failed: ${String(e.stderr).slice(-1500)}`);
  }
};
const sha = (f) => createHash('sha256').update(readFileSync(f)).digest('hex');

/** Integrated loudness / true peak of a file, from ffmpeg loudnorm's measurement pass. */
const loudnessOf = (input) => {
  const r = spawnSync('ffmpeg', ['-hide_banner', '-nostats', '-i', input, '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json', '-f', 'null', '-'], {encoding: 'utf8', maxBuffer: 1 << 26});
  if (r.status !== 0) throw new Error(`ffmpeg failed: ${r.stderr.slice(-1500)}`);
  return JSON.parse(r.stderr.slice(r.stderr.lastIndexOf('{'), r.stderr.lastIndexOf('}') + 1));
};
/** Two-pass loudnorm to -14 LUFS / -1.5 dBTP. */
const normalize = (input, output) => {
  const m = loudnessOf(input);
  ffmpegErr(['-y', '-i', input, '-af',
    `loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=${m.input_i}:measured_TP=${m.input_tp}:measured_LRA=${m.input_lra}:measured_thresh=${m.input_thresh}:offset=${m.target_offset}:linear=true,alimiter=limit=0.82:level=false,aresample=48000`,
    '-ar', '48000', '-ac', '2', '-c:a', 'pcm_s16le', output]);
  return loudnessOf(output);
};

const report = [];
for (const slug of readdirSync(join(root, 'episodes')).sort()) {
  const ep = JSON.parse(readFileSync(join(root, 'episodes', slug, 'episode.json'), 'utf8'));
  if (only.length && !only.includes(ep.id)) continue;
  const timing = JSON.parse(readFileSync(join(root, 'episodes', slug, 'timing.json'), 'utf8'));
  for (const lang of ['zh', 'en']) {
    const t = timing[lang];
    const total = t.frames / FPS;
    const work = join(root, 'renders/mix', slug, lang);
    mkdirSync(work, {recursive: true});
    // 1 voice track on the timeline
    const placed = t.scenes.flatMap((s) => s.lines.map((l) => ({id: l.id, ms: Math.round(((s.from + l.from) / FPS) * 1000)})));
    const inputs = placed.flatMap((l) => ['-i', join(root, 'renders/voice', slug, lang, `${l.id}.mp3`)]);
    const delays = placed.map((l, i) => `[${i}:a]aresample=48000,aformat=channel_layouts=stereo,adelay=${l.ms}|${l.ms}[v${i}]`).join(';');
    const voice = join(work, 'voice.wav');
    ffmpegErr(['-y', ...inputs, '-filter_complex', `${delays};${placed.map((_, i) => `[v${i}]`).join('')}amix=inputs=${placed.length}:duration=longest:normalize=0,apad=whole_dur=${total.toFixed(3)},atrim=0:${total.toFixed(3)}[out]`, '-map', '[out]', '-ar', '48000', '-c:a', 'pcm_s16le', voice]);
    // 2 score from the scene emotions
    const segments = [];
    t.scenes.forEach((s, i) => {
      const e = ep.scenes[i].emotion;
      const t0 = i === 0 ? 0 : +(s.from / FPS).toFixed(3);
      const t1 = +((s.from + s.frames) / FPS).toFixed(3);
      if (segments.length && segments.at(-1).e === e) segments.at(-1).t1 = t1;
      else segments.push({e, t0, t1});
    });
    const spec = join(work, 'segments.json');
    writeFileSync(spec, JSON.stringify({duration: +total.toFixed(3), fadeOut: 1.6, segments}, null, 1));
    const score = join(work, 'score.wav');
    run('node', [join(skill, 'compose.mjs'), spec, score]);
    const curve = spawnSync('python3', [join(skill, 'measure.py'), spec, score], {encoding: 'utf8'});
    // 3 masters
    const withBgm = join(work, 'mix-bgm.wav');
    ffmpegErr(['-y', '-i', voice, '-i', score, '-filter_complex',
      '[1:a]aresample=48000,volume=-15dB,apad,atrim=0:' + total.toFixed(3) + '[m];[0:a]asplit=2[v1][v2];[m][v1]sidechaincompress=threshold=0.02:ratio=6:attack=15:release=450:makeup=1[md];[v2][md]amix=inputs=2:duration=first:normalize=0[out]',
      '-map', '[out]', '-ar', '48000', '-c:a', 'pcm_s16le', withBgm]);
    const finalBgm = join(work, 'final-bgm.wav');
    const finalVoice = join(work, 'final-voice.wav');
    const lBgm = normalize(withBgm, finalBgm);
    const lVoice = normalize(voice, finalVoice);
    const picture = join(root, 'renders', slug, `${slug}.${lang}.picture.mp4`);
    const outs = {bgm: join(root, 'renders', slug, `${slug}.${lang}.mp4`), noBgm: join(root, 'renders', slug, `${slug}.${lang}.no-bgm.mp4`)};
    for (const [k, audio] of [['bgm', finalBgm], ['noBgm', finalVoice]]) {
      ffmpegErr(['-y', '-i', picture, '-i', audio, '-map', '0:v:0', '-map', '1:a:0', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-ac', '2', '-movflags', '+faststart', '-shortest', outs[k]]);
    }
    report.push({episode: ep.id, slug, lang, seconds: +total.toFixed(3), scoreCurve: curve.status === 0 ? 'PASS' : `FAIL ${curve.stdout.slice(-300)}`,
      loudness: {bgm: {I: lBgm.input_i, TP: lBgm.input_tp}, noBgm: {I: lVoice.input_i, TP: lVoice.input_tp}},
      sha256: {picture: sha(picture), bgm: sha(outs.bgm), noBgm: sha(outs.noBgm)}});
    console.log('mixed', ep.id, lang, `${total.toFixed(2)}s`, `bgm I=${lBgm.input_i} TP=${lBgm.input_tp}`, `voice I=${lVoice.input_i}`, curve.status === 0 ? 'curve PASS' : 'curve FAIL');
  }
}
writeFileSync(join(root, 'renders/mix/report.json'), JSON.stringify(report, null, 2));

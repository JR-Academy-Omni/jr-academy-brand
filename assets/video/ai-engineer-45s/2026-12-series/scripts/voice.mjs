// Generates the ElevenLabs voiceover for every spoken line (scene cues + the end-card line), zh and en,
// through the production backend TtsService (/classroom-engine/tts/synthesize). The ElevenLabs key stays
// in Super Admin AI Settings; this script only sends the owner's admin JWT, read from a 600 file.
//
// PAID. Run only with an owner-approved scope and cap:
//   TTS_JWT_FILE=~/.jr-omni/classroom-voice-jwt TTS_CHAR_CAP=20000 node scripts/voice.mjs [P04 P06 ...]
//   node scripts/voice.mjs --dry-run      counts characters, calls nothing
//
// Audio goes to renders/voice/<slug>/<lang>/<line>.mp3 (git-ignored). A line whose text, voice and model
// are unchanged is not generated again. Every call (also failed ones) is counted in renders/voice/ledger.json
// before it is sent; a call that would pass the cap is not sent. The first HTTP error stops the run.
// Then writes episodes/<slug>/voice.json: provider, model, voice, text hash, audio hash and length per line.
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync} from 'node:fs';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {spokenLines} from './lines.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const repo = join(root, '../../../../..');
const args = process.argv.slice(2);
const dry = args.includes('--dry-run');
const only = args.filter((a) => !a.startsWith('--'));
const PROVIDER = 'elevenlabs-tts';
const MODEL = 'eleven_v3';
const SPEAKER = 'amy'; // skills-data/classroom-speakers: the registered default narrator
const speaker = JSON.parse(readFileSync(join(repo, 'skills-data/classroom-speakers', `${SPEAKER}.json`), 'utf8'));
const API = (process.env.PROD_API_BASE || 'https://api.jiangren.com.au').replace(/\/$/, '');
const sha = (v) => createHash('sha256').update(v).digest('hex');
const seconds = (f) => Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], {encoding: 'utf8'}).trim());

const ledgerPath = join(root, 'renders/voice/ledger.json');
mkdirSync(dirname(ledgerPath), {recursive: true});
const ledger = existsSync(ledgerPath) ? JSON.parse(readFileSync(ledgerPath, 'utf8')) : {used: 0, calls: []};
const cap = Number(process.env.TTS_CHAR_CAP || 0);
if (!dry && !(cap > 0)) throw new Error('BLOCKED_NO_CAP: set TTS_CHAR_CAP to the owner-approved character cap');
const token = dry ? '' : readFileSync(process.env.TTS_JWT_FILE, 'utf8').trim();

let planned = 0;
for (const slug of readdirSync(join(root, 'episodes')).sort()) {
  const ep = JSON.parse(readFileSync(join(root, 'episodes', slug, 'episode.json'), 'utf8'));
  if (only.length && !only.includes(ep.id)) continue;
  const manifestPath = join(root, 'episodes', slug, 'voice.json');
  const old = existsSync(manifestPath) ? JSON.parse(readFileSync(manifestPath, 'utf8')) : null;
  const out = {episode: ep.id, slug, provider: PROVIDER, transport: 'JR Academy backend TtsService /classroom-engine/tts/synthesize',
    credentialSource: 'Super Admin AI Settings → ElevenLabs (TTS)', model: MODEL, speakerKey: SPEAKER,
    voiceId: speaker.elevenLabsId, voiceName: speaker.elevenLabsName, systemTtsFallbackAllowed: false,
    usageRights: "Generated under JR Academy's ElevenLabs account for JR Academy's own AI Engineer explainer series.",
    languages: {}};
  for (const lang of ['zh', 'en']) {
    const dir = join(root, 'renders/voice', slug, lang);
    mkdirSync(dir, {recursive: true});
    const lines = [];
    for (const line of spokenLines(ep, lang)) {
      const textSha = sha(`${MODEL}|${speaker.elevenLabsId}|${line.say}`);
      const file = join(dir, `${line.id}.mp3`);
      const prev = old?.languages?.[lang]?.lines?.find((l) => l.id === line.id);
      if (!(prev && prev.textSha256 === textSha && existsSync(file))) {
        planned += line.say.length;
        if (dry) { lines.push({id: line.id, text: line.say}); continue; }
        if (ledger.used + line.say.length > cap) throw new Error(`BLOCKED_CAP used=${ledger.used} +${line.say.length} > ${cap}`);
        ledger.used += line.say.length;
        const call = {episode: ep.id, lang, id: line.id, chars: line.say.length, at: new Date().toISOString()};
        ledger.calls.push(call);
        writeFileSync(ledgerPath, JSON.stringify(ledger, null, 2));
        const res = await fetch(`${API}/classroom-engine/tts/synthesize`, {
          method: 'POST',
          headers: {Authorization: `Bearer ${token}`, 'Content-Type': 'application/json'},
          body: JSON.stringify({providerId: PROVIDER, modelId: MODEL, voice: speaker.elevenLabsId, text: line.say}),
        });
        if (!res.ok) {
          call.status = `http_${res.status}`;
          call.error = (await res.text()).slice(0, 300);
          writeFileSync(ledgerPath, JSON.stringify(ledger, null, 2));
          throw new Error(`TTS ${ep.id} ${lang} ${line.id} failed: ${call.status} ${call.error}`);
        }
        writeFileSync(file, Buffer.from(await res.arrayBuffer()));
        call.status = 'ok';
        writeFileSync(ledgerPath, JSON.stringify(ledger, null, 2));
        console.log('voiced', ep.id, lang, line.id, `${line.say.length} chars, ledger ${ledger.used}/${cap}`);
      }
      lines.push({id: line.id, text: line.text, say: line.say, textSha256: textSha,
        audioSha256: sha(readFileSync(file)), seconds: seconds(file), generatedAt: prev?.textSha256 === textSha ? prev.generatedAt : new Date().toISOString()});
    }
    out.languages[lang] = {locale: lang === 'zh' ? 'zh-CN' : 'en-AU', lines};
  }
  if (!dry) writeFileSync(manifestPath, JSON.stringify(out, null, 2) + '\n');
}
console.log(dry ? `dry run: ${planned} characters to generate` : `done; ledger ${ledger.used}/${cap}`);

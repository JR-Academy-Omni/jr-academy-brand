# AI Engineer 45s · 2026-12 batch (8 episodes)

Eight 1080×1920, 30fps vertical explainers, 45–46 s each, built in one Remotion
project with shared JR Craft components. Topic choice and the fact sheet are in
[OUTLINE.md](OUTLINE.md).

| ID | Episode | Visual mechanism |
|---|---|---|
| P04 | `2026-12-18-embedding-semantic-search` | sentences become arrows; the query ranks by angle |
| P06 | `2026-12-18-context-window-not-knowledge-base` | the window fills per request; the oldest history is pushed out |
| P07 | `2026-12-18-rag-system-design` | offline and online pipelines; a permission filter at retrieval |
| P11 | `2026-12-18-chunk-size` | one document cut three ways around a cross-page definition |
| P13 | `2026-12-18-fine-tuning-vs-rag` | knowledge vs behaviour; cost of one update; combined pipeline |
| P16 | `2026-12-18-structured-output-validation` | schema check, then business-rule check, before the tool runs |
| P19 | `2026-12-18-rag-eval-two-stages` | trace a wrong answer; a probe after retrieval and after generation |
| P20 | `2026-12-18-prompt-injection-guardrails` | indirect injection path; the tool permission layer stops actions |

## Single source of truth

- `episodes/<slug>/episode.json`: all on-screen text and subtitles (zh + en),
  scene timing and visual data. The video, the SRT files and transcripts are
  derived from it.
- `episodes/<slug>/SOURCE.md`: claim, evidence, boundaries, narration.
- `shared-copy.json`: series tag and the shared free sign-up end card.

Copy was written by a Sonnet sub-agent from the outline; the main session fixed
the facts, layout and checks.

## Outputs (git-ignored `renders/`)

Per episode in `renders/<slug>/`:

- `<slug>.zh.no-voice.mp4`: Chinese on screen, Chinese subtitles with English
  under each line.
- `<slug>.en.no-voice.mp4`: English on screen and English subtitles.
- `<slug>.zh.srt`, `<slug>.en.srt`, and plain transcripts (future voiceover
  scripts).

The cuts are silent (`--muted`): no voiceover and no music.

## Voiceover and music (owner approved 2026-12-18: ElevenLabs, up to USD 50)

Pipeline, in order:

1. `scripts/voice.mjs`: ElevenLabs `eleven_v3`, registered `default` speaker `amy`, through the
   production backend TtsService (`/classroom-engine/tts/synthesize`). The key stays in Super Admin
   AI Settings; the script sends only the owner's admin JWT from a 600 file (the repo's
   `curriculum/.claude/skills/ai-classroom-course/scripts/voice-login.mjs` writes one after the owner
   clicks 允许). Counts characters in `renders/voice/ledger.json` against `TTS_CHAR_CAP` before each
   call and stops on the first error. Writes `episodes/<slug>/voice.json` (provider, model, voice ID,
   text and audio hashes, length per line). `--dry-run` counts characters (6,259 for all 16 cuts).
2. `scripts/timing.mjs`: scene lengths and line starts per language from the measured voice →
   `episodes/<slug>/timing.json`. The compositions, captions, SRT and mix all read it.
3. `scripts/render-all.mjs`: silent picture per cut, then `scripts/mix.mjs`: voice track, music from
   `emotion-score-synth` (code synthesis, no samples, no music API; one `emotion` per scene in
   episode.json), music ducked under the voice, -14 LUFS / -1.5 dBTP, and two masters muxed from the
   same video stream: `<slug>.<lang>.mp4` (with music) and `<slug>.<lang>.no-bgm.mp4`.

Status 2026-12-18: the pipeline ran end to end on silent test audio; no voice has been generated yet
because the owner's sign-in was not approved, so `voice.json` / `timing.json` do not exist and the
compositions cannot render until step 1 has run.

## Next step in every video

The end card asks for free sign-up at JR Academy (account saves learning
progress and cloud notes) and points to the profile or description. No URL,
domain or QR code appears in the video, so the same cut can go to non-YouTube
platforms. Suggested link for profiles and descriptions:
`https://jracademy.ai/user/sign-up?redirectTo=%2Flearn%2Fai-engineer&utm_source={platform}&utm_medium=social&utm_campaign=aie_45s&utm_content={ID}`.

## Run

```bash
npm install
npm run validate      # copy limits, reading speed, banned phrases, no URL/domain
npm run typecheck
TTS_JWT_FILE=~/.jr-omni/classroom-voice-jwt TTS_CHAR_CAP=20000 node scripts/voice.mjs
npm run render:all    # timing, SRT, 16 silent pictures, then the two masters per cut
npm run studio        # preview
```

## Not done in this batch

- Voiceover and music (see above), platform covers (series rule: covers come from
  the image model) and the independent review gate. Because of that, these
  episodes are not entered in the catalog's production ledger yet.
- MCP has no catalog entry, so it was not produced.

## Bilingual covers

16 standalone 1080 × 1920 PNGs in the ignored `renders/covers/` directory. Codex generated each cover including the title from the corresponding episode. [covers.json](covers.json) lists prompts, source hashes and final file hashes. No platform upload.

| Episode | Chinese | English |
|---|---|---|
| P04 | `P04.zh.png` | `P04.en.png` |
| P06 | `P06.zh.png` | `P06.en.png` |
| P07 | `P07.zh.png` | `P07.en.png` |
| P11 | `P11.zh.png` | `P11.en.png` |
| P13 | `P13.zh.png` | `P13.en.png` |
| P16 | `P16.zh.png` | `P16.en.png` |
| P19 | `P19.zh.png` | `P19.en.png` |
| P20 | `P20.zh.png` | `P20.en.png` |

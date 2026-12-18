# AI Engineer 45s · 2026-12 batch: outline and fact sheet

This file is the brief for the episode copy. Each episode's
`episodes/<slug>/episode.json` is its single source of truth for on-screen text
and subtitles; `SOURCE.md` in the same folder records claim, evidence and
boundaries.

## Topic selection

Eight topics come from `.codex/skills/ai-engineer-short-video/references/topic-catalog.md`.
The coordinator asked for RAG, Chunking, Embedding, Fine-tuning vs RAG, MCP,
Tool Calling, Eval and Guardrails, with the catalog as the authority. That is an
explicit override of the strict P04→P11 order:

| Catalog ID | Requested theme | Episode slug |
|---|---|---|
| P04 | Embedding | `2026-12-18-embedding-semantic-search` |
| P06 | (context, needed before RAG) | `2026-12-18-context-window-not-knowledge-base` |
| P07 | RAG | `2026-12-18-rag-system-design` |
| P11 | Chunking | `2026-12-18-chunk-size` |
| P13 | Fine-tuning vs RAG | `2026-12-18-fine-tuning-vs-rag` |
| P16 | Tool Calling (structured arguments) | `2026-12-18-structured-output-validation` |
| P19 | Eval | `2026-12-18-rag-eval-two-stages` |
| P20 | Guardrails | `2026-12-18-prompt-injection-guardrails` |

MCP has no catalog entry, so it is not produced in this batch. P05, P08, P09,
P10 remain unproduced and keep their places in the order.

## Shared rules for the copy

- One engineering judgement per episode. Hook in the first 2 seconds, no intro.
- Audience: backend / full-stack developers moving into AI engineering, and
  people preparing AI Engineer interviews.
- No salary, offer, employment rate, learner counts, places, partner badges.
- No URL, domain or QR code inside the video (non-YouTube platforms reuse it).
- Next step is free sign-up: end card says sign up free at JR Academy to keep
  learning the AI Engineer learning hub; an account saves learning progress and
  keeps notes in the cloud. The link lives in the profile / description only.
- No "example / simulated / demo" labels on screen.

## Facts that may be stated (checked 2026-12-18)

| Episode | Fact | Source |
|---|---|---|
| P04 | An embedding turns text into a vector; distance between vectors measures relatedness (small distance = high relatedness); the guide ranks documents by cosine similarity between query and document vectors; used for search, clustering, recommendation. Do NOT say cosine is "the recommended" measure | OpenAI embeddings guide (developers.openai.com/api/docs/guides/embeddings) |
| P06 | The context window is all the text the model can reference when generating a response, including the response; it is working memory, separate from training data | Anthropic context windows doc |
| P07 | RAG = ingest, chunk, embed, index; at query time retrieve, rerank, then answer grounded in retrieved text with citations; evaluation and access control are part of the design | Microsoft Generative AI for Beginners (RAG lesson); AI Engineering book resources |
| P11 | Small chunks lose the surrounding definition; large chunks add noise; overlap only fixes boundaries, it does not fix a bad parse; pick chunk size with a retrieval evaluation | catalog P11 plan; RAG Tutorial v2 |
| P13 | RAG gives the model domain-specific context at answer time (knowledge); fine-tuning targets consistency of behaviour, e.g. formatting or tone (behaviour); the two are additive and can be combined, but combining must be re-evaluated (the guide reports a case where adding RAG lowered accuracy) — say "can combine, measure it", never "combining is always better" | OpenAI "Optimizing LLM accuracy" |
| P16 | JSON mode gives valid JSON but not schema adherence; Structured Outputs constrains completed, non-refusal output to the supplied JSON Schema; the application still handles refusals and incomplete responses, and schema-valid is not business-valid, so the application validates before executing a tool call | OpenAI Structured Outputs guide |
| P19 | Evaluate retrieval (did we fetch the right chunks: recall / precision at k) separately from generation (is the answer grounded in the fetched text and correct) | AI Engineering book resources; RAG Tutorial v2 |
| P20 | OWASP LLM01:2025 Prompt Injection; indirect injection arrives through external content like web pages or files; RAG and fine-tuning do not fully mitigate it; mitigations: constrain behaviour, validate output format, input/output filtering, least privilege, human approval for high-risk actions, segregate external content | OWASP GenAI LLM01:2025 page |

## Scene skeletons

Durations are fixed by the skeleton; the writer fills headlines and subtitle
cues. Each scene's cues must be readable in its duration (about 5 Chinese
characters per second, English under 17 characters per second). Scene types are
the visual components in `src/visuals/`.

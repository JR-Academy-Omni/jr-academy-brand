# RAG 答错了，先查哪一半？

- Episode ID: 2026-12-18-rag-eval-two-stages
- Catalog ID: P19
- Series: ai-engineer-45s
- Status: copy-drafted
- Master language: zh-CN (zh + en subtitles; no voiceover in this cut)

## Claim (one falsifiable engineering claim)

Evaluate retrieval and generation separately so a wrong RAG answer can be traced to the half that broke.

## Viewer action (free sign-up as next step + one technical action)

- Next step: sign up free at JR Academy to keep learning the AI Engineer learning hub; an account saves learning progress and keeps notes in the cloud. The link lives in the profile and description only.
- Technical action: Label relevant chunks for a handful of questions and measure recall@k before touching the prompt.

## Evidence

| Claim fragment | Source (OUTLINE.md fact table) | Checked |
|---|---|---|
| Evaluate retrieval (recall / precision at k) separately from generation (grounded and correct) | AI Engineering book resources; RAG Tutorial v2 | 2026-12-18 |
| Wrong documents: chunking, embedding, hybrid search, rerank; right documents wrong answer: prompt, grounding, refusal | general engineering practice | 2026-12-18 |

## Boundaries

- Safe to say: Two stages, two probes, two fix lists.
- Do not overclaim: Do not give target recall values; do not claim hybrid search or rerank always fixes retrieval.

## Narration zh

RAG 答错了，是检索错，还是生成错？问题先检索，再生成，才出了这个错误答案。错可能在检索，也可能在生成，得分开看。检索后量 recall@k、precision@k。对照事先标好的相关 chunk。生成后看答案有无依据、对不对。文档没找对：改切块和 rerank。找对却答错：改 prompt 和拒答。先定位是哪一半，再动手改。

## Narration en

A RAG answer is wrong: retrieval or generation? Question to retrieval to generation to a wrong answer. The fault is in retrieval or generation; check each apart. After retrieval, measure recall@k and precision@k. Compare against chunks you labelled as relevant. After generation, check it's grounded in the text and correct. Wrong documents: fix chunking, embedding, rerank. Right documents, wrong answer: fix the prompt and grounding. Find which half broke before you fix anything.

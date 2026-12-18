# Chunk 切多大才对？

- Episode ID: 2026-12-18-chunk-size
- Catalog ID: P11
- Series: ai-engineer-45s
- Status: copy-drafted
- Master language: zh-CN (zh + en subtitles; no voiceover in this cut)

## Claim (one falsifiable engineering claim)

No universal chunk size exists; choosing one needs a retrieval eval that compares strategies by recall@k.

## Viewer action (free sign-up as next step + one technical action)

- Next step: sign up free at JR Academy to keep learning the AI Engineer learning hub; an account saves learning progress and keeps notes in the cloud. The link lives in the profile and description only.
- Technical action: Write 10 real questions with known answer passages and compare recall@k across two chunking strategies.

## Evidence

| Claim fragment | Source (OUTLINE.md fact table) | Checked |
|---|---|---|
| Small chunks lose the surrounding definition; large chunks add noise | catalog P11 plan; RAG Tutorial v2 | 2026-12-18 |
| Overlap fixes boundaries but not a bad parse | catalog P11 plan; RAG Tutorial v2 | 2026-12-18 |
| Pick chunk size with a retrieval evaluation (recall@k) | catalog P11 plan; RAG Tutorial v2 | 2026-12-18 |

## Boundaries

- Safe to say: Chunk size is a measured choice; overlap helps boundaries only; table or header parse errors are a parsing problem.
- Do not overclaim: Do not name a best size or token count; do not claim structure-based cutting always wins.

## Narration zh

chunk 多大？别拍脑袋，跑评测。同一份文档里，有个定义正好跨了页。切太小，定义被劈开；切太大，一块里全是噪音。按标题结构切，定义才完整留在一块里。Overlap 在边界重复文字，免得句子被切断。表格乱了、页眉混进正文，是解析的锅。先写一批真实问题，标出答案在哪一段。每种切法跑一遍，比 recall@k，留最好的。面试这么答：先评测，再定 chunk 大小。

## Narration en

Chunk size? Don't guess, run an eval. One document, with a definition that spans a page break. Too small splits the definition; too large buries it in noise. Cutting by heading structure keeps the definition whole. Overlap repeats text at the boundary so no sentence is cut. Scrambled tables and stray page headers are a parsing problem. Write real questions and mark which passage holds each answer. Run each chunking strategy, compare recall@k, keep the winner. In an interview: evaluate first, then fix the chunk size.

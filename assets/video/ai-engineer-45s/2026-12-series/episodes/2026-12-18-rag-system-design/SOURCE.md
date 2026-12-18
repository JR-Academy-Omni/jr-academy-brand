# 怎么从零设计一个 RAG？

- Episode ID: 2026-12-18-rag-system-design
- Catalog ID: P07
- Series: ai-engineer-45s
- Status: copy-drafted
- Master language: zh-CN (zh + en subtitles; no voiceover in this cut)

## Claim (one falsifiable engineering claim)

A RAG design answer is two pipelines (offline ingest, online query) plus two scoring points: access control at retrieval and separate evaluation.

## Viewer action (free sign-up as next step + one technical action)

- Next step: sign up free at JR Academy to keep learning the AI Engineer learning hub; an account saves learning progress and keeps notes in the cloud. The link lives in the profile and description only.
- Technical action: Draw your own RAG design as offline and online pipelines and mark where access control and eval sit.

## Evidence

| Claim fragment | Source (OUTLINE.md fact table) | Checked |
|---|---|---|
| Ingest, chunk, embed, index; at query time retrieve, rerank, answer grounded with citations | Microsoft Generative AI for Beginners (RAG lesson) | 2026-12-18 |
| Evaluation and access control are part of the design | AI Engineering book resources | 2026-12-18 |

## Boundaries

- Safe to say: Offline index build, online retrieve-rerank-answer, permission filter at retrieval, separate evaluation.
- Do not overclaim: Do not name a specific vector database or model; do not claim rerank is mandatory.

## Narration zh

设计 RAG？答两条流水线。离线这条线：文档先解析，再切成 chunk。每块做 embedding，写进向量索引。在线：先召回 top-k，再 rerank。最后基于检索到的原文回答，并附上引用。得分点一：检索时按权限过滤，无权的块进不了模型。得分点二：检索和回答分开评测。面试按这个顺序答：离线、在线、权限、评测。

## Narration en

Design RAG? Answer with two pipelines. Offline: parse the documents, then cut them into chunks. Embed each chunk and write it to the vector index. Online: retrieve the top-k, then rerank them. Then answer from the retrieved text, with citations. One: filter by permission at retrieval; hidden chunks stay out. Two: evaluate retrieval and the answer separately. Answer in this order: offline, online, access, evaluation.

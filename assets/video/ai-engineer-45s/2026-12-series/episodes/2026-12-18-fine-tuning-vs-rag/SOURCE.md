# 微调还是 RAG？先问改什么

- Episode ID: 2026-12-18-fine-tuning-vs-rag
- Catalog ID: P13
- Series: ai-engineer-45s
- Status: copy-drafted
- Master language: zh-CN (zh + en subtitles; no voiceover in this cut)

## Claim (one falsifiable engineering claim)

Ask whether you are changing knowledge or behaviour: knowledge changes go to RAG, stable behaviour to fine-tuning; combining is possible but must be measured.

## Viewer action (free sign-up as next step + one technical action)

- Next step: sign up free at JR Academy to keep learning the AI Engineer learning hub; an account saves learning progress and keeps notes in the cloud. The link lives in the profile and description only.
- Technical action: Sort your own requirements into changing facts and stable behaviour, then re-evaluate any combination.

## Evidence

| Claim fragment | Source (OUTLINE.md fact table) | Checked |
|---|---|---|
| RAG supplies domain-specific context at answer time (knowledge) | OpenAI Optimizing LLM accuracy | 2026-12-18 |
| Fine-tuning targets consistency of behaviour such as format or tone | OpenAI Optimizing LLM accuracy | 2026-12-18 |
| The two are additive and can combine, but must be re-evaluated | OpenAI Optimizing LLM accuracy (guide reports a case where adding RAG lowered accuracy) | 2026-12-18 |
| RAG update = edit doc and re-index; fine-tune update = examples, train, evaluate, redeploy | general engineering practice | 2026-12-18 |

## Boundaries

- Safe to say: They can combine; measure it.
- Do not overclaim: Never say combining RAG and fine-tuning is always better; do not give cost or latency numbers.

## Narration zh

微调还是 RAG？先问你要改知识还是行为。同一个客服助手，有两类需求。价格表、政策这类会变的事实用 RAG。格式、语气、标签这类稳定行为用微调。RAG 改一次：改文档、重建索引，下次查询就生效。微调改一次：准备样本、训练、评测、重新部署。可以组合：微调管格式，RAG 供应今天的事实。组合后是不是更好？要实测。改知识用 RAG，改行为用微调，组合要实测。

## Narration en

Fine-tune or RAG? First ask: knowledge or behaviour? Same support assistant, two kinds of need. Facts that change, like prices and policy, go to RAG. Stable behaviour like format, tone and labels goes to fine-tuning. RAG: edit the document and re-index; it applies on the next query. Fine-tuning: prepare examples, train, evaluate, redeploy. They can combine: tuning fixes format, RAG brings today's facts. Better together? Measure it. Knowledge via RAG, behaviour via tuning; combine, then measure.

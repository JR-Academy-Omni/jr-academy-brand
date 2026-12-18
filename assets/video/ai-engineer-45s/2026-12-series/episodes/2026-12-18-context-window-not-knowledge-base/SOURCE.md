# 大 context 等于知识库吗？

- Episode ID: 2026-12-18-context-window-not-knowledge-base
- Catalog ID: P06
- Series: ai-engineer-45s
- Status: copy-drafted
- Master language: zh-CN (zh + en subtitles; no voiceover in this cut)

## Claim (one falsifiable engineering claim)

A larger context window is a per-request workbench that includes the answer, not a knowledge base.

## Viewer action (free sign-up as next step + one technical action)

- Next step: sign up free at JR Academy to keep learning the AI Engineer learning hub; an account saves learning progress and keeps notes in the cloud. The link lives in the profile and description only.
- Technical action: Count tokens for system prompt, history, retrieved passages and answer room in one of your own requests.

## Evidence

| Claim fragment | Source (OUTLINE.md fact table) | Checked |
|---|---|---|
| Context window is all text the model can reference, including the response | Anthropic context windows doc | 2026-12-18 |
| Working memory, separate from training data | Anthropic context windows doc | 2026-12-18 |
| Full window means oldest history is cut; knowledge base is outside storage, fetched on demand | Anthropic context windows doc plus general engineering practice | 2026-12-18 |

## Boundaries

- Safe to say: Window is rebuilt each request, limited, includes output; a knowledge base is external and updatable.
- Do not overclaim: Do not quote window sizes, model names or truncation behaviour of a specific API.

## Narration zh

窗口再大，也只是这一次请求的工作台。每次请求都把系统提示、历史、检索片段和问题塞进窗口。还得给回答留位置，因为输出也算在窗口里。窗口满了，最早的历史就被挤出去。窗口是每次重装的工作台，容量有限。知识库在窗口外，随时更新，按需检索。先估 token 预算，旧历史做摘要。该检索再检索，给回答留位置。记住：先算预算，再决定摘要还是检索。

## Narration en

However big, the window is just this request's workbench. Every request packs prompt, history, passages and question in. You must leave room for the answer too, since output counts. When it's full, the oldest history gets cut. The window is a workbench rebuilt every request, with limited space. A knowledge base sits outside, updates any time, is fetched on demand. Budget tokens first and summarise old history. Retrieve only what's needed, and keep room for the answer. Remember: budget first, then decide what to summarise or retrieve.

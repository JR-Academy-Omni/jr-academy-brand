# 让模型输出 JSON，就能直接执行吗？

- Episode ID: 2026-12-18-structured-output-validation
- Catalog ID: P16
- Series: ai-engineer-45s
- Status: copy-drafted
- Master language: zh-CN (zh + en subtitles; no voiceover in this cut)

## Claim (one falsifiable engineering claim)

Schema-valid output is not business-valid, so the application must validate the schema and the business rules before running a tool call.

## Viewer action (free sign-up as next step + one technical action)

- Next step: sign up free at JR Academy to keep learning the AI Engineer learning hub; an account saves learning progress and keeps notes in the cloud. The link lives in the profile and description only.
- Technical action: Add a schema validation step and a business rule check before each tool call in your own app.

## Evidence

| Claim fragment | Source (OUTLINE.md fact table) | Checked |
|---|---|---|
| JSON mode gives valid JSON but not schema adherence | OpenAI Structured Outputs guide | 2026-12-18 |
| Structured Outputs constrains completed, non-refusal output to the schema; responses can still be cut off or refused | OpenAI Structured Outputs guide | 2026-12-18 |
| Schema-valid is not business-valid; validate before executing a tool call | OpenAI Structured Outputs guide plus engineering practice | 2026-12-18 |

## Boundaries

- Safe to say: Structured Outputs constrains completed, non-refusal output to the schema; handle refusals and cut-offs.
- Do not overclaim: Do not say Structured Outputs guarantees valid business data or that it never fails.

## Narration zh

提示里要 JSON，照样拿到坏 JSON。四个输出，先过 JSON Schema 校验。一个被截断，一个类型错，一个缺必填。只有完整、类型对、字段齐的能过。JSON mode 只保证能解析。结构化输出按 schema 约束，仍可能拒答。退款 5000，订单才 120，JSON 合法。但在调用退款工具前，必须先拦下。执行前两道关：schema 校验，业务规则校验。

## Narration en

Asking for JSON in the prompt can still return broken JSON. Four outputs hit the JSON Schema check. One is cut off, one mistyped, one lacks a required field. Only the complete, correctly typed one passes. JSON mode gives parseable JSON, but not schema adherence. Structured Outputs follows the schema, yet can still be refused. A 5000 refund on a 120 order is perfectly valid JSON. Schema-valid isn't business-valid: block it first. Two gates before execution: schema, then business rules.

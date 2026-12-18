# Prompt 写一句，防得住注入吗？

- Episode ID: 2026-12-18-prompt-injection-guardrails
- Catalog ID: P20
- Series: ai-engineer-45s
- Status: copy-drafted
- Master language: zh-CN (zh + en subtitles; no voiceover in this cut)

## Claim (one falsifiable engineering claim)

A system prompt line is not a security boundary; enforce permissions at the tool layer and treat external content as data.

## Viewer action (free sign-up as next step + one technical action)

- Next step: sign up free at JR Academy to keep learning the AI Engineer learning hub; an account saves learning progress and keeps notes in the cloud. The link lives in the profile and description only.
- Technical action: List each tool your agent can call and give each a permission rule and approval requirement outside the prompt.

## Evidence

| Claim fragment | Source (OUTLINE.md fact table) | Checked |
|---|---|---|
| Indirect injection arrives through external content like web pages or files | OWASP GenAI LLM01:2025 | 2026-12-18 |
| RAG and fine-tuning do not fully mitigate it | OWASP GenAI LLM01:2025 | 2026-12-18 |
| Mitigations: constrain behaviour, validate output, least privilege, human approval for high-risk actions, segregate external content | OWASP GenAI LLM01:2025 | 2026-12-18 |

## Boundaries

- Safe to say: May cite OWASP LLM01 by name; the prompt is not a security boundary.
- Do not overclaim: Do not claim any defence fully prevents injection; the tool permission gate illustrates the principle, not a named product.

## Narration zh

提示里写一句，防不住注入。网页或文件里藏一句指令，被检索进了 context。模型把数据当成命令，直接去调用发邮件工具。护栏不在 prompt，在工具权限层。读知识库可以，客户资料发外部要人工确认。删除工单，agent 没有权限。按 OWASP LLM01：外部内容当数据。工具最小权限，输出要校验，高风险要人批。权限要在工具层卡，别靠 prompt。

## Narration en

One line in the system prompt won't stop injection. A page hides an instruction; retrieval pulls it into context. The model treats data as a command and calls the email tool. Guardrails live in the tool permission layer, not the prompt. Reading the KB is fine; emailing data out needs approval. Deleting tickets isn't in this agent's permissions. Per OWASP LLM01, treat external content as data. Least privilege, validated output, human approval for risky actions. Enforce permissions at the tool layer, not in the prompt.

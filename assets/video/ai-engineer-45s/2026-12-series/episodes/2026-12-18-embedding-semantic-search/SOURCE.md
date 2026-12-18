# Embedding 为什么能搜到意思？

- Episode ID: 2026-12-18-embedding-semantic-search
- Catalog ID: P04
- Series: ai-engineer-45s
- Status: copy-drafted
- Master language: zh-CN (zh + en subtitles; no voiceover in this cut)

## Claim (one falsifiable engineering claim)

Embeddings compare meaning by vector direction, so paraphrases match; they give a ranking position, not an answer, and can rank exact codes poorly.

## Viewer action (free sign-up as next step + one technical action)

- Next step: sign up free at JR Academy to keep learning the AI Engineer learning hub; an account saves learning progress and keeps notes in the cloud. The link lives in the profile and description only.
- Technical action: Test paraphrase recall and exact-code recall as two separate retrieval checks.

## Evidence

| Claim fragment | Source (OUTLINE.md fact table) | Checked |
|---|---|---|
| An embedding turns text into a vector; smaller distance means higher relatedness | OpenAI embeddings guide | 2026-12-18 |
| Documents are ranked by cosine similarity between query and document vectors | OpenAI embeddings guide | 2026-12-18 |
| Used for search, clustering, recommendation | OpenAI embeddings guide | 2026-12-18 |
| Exact codes may rank poorly; keyword search is exact on codes | general engineering practice | 2026-12-18 |

## Boundaries

- Safe to say: May say ranking by cosine similarity (angle between vectors).
- Do not overclaim: Do not say cosine similarity is the recommended measure; do not claim embeddings always miss exact codes.

## Narration zh

用户换个说法，关键词就搜不到了。文字变成向量，距离越近越相关。你看，两句退款的话，方向几乎一样。字面不同，意思相近的就聚在一起。查询也转成向量，按余弦相似度（夹角）排序。两句退款排最前，虽然字面几乎不重合。关键词对产品编号很准，但听不懂换种说法。Embedding 能抓同义，但精确编号可能排靠后。面试这么答：按意思排序，换说法和精确编号分开测。

## Narration en

Rephrase the question and keyword search misses it. An embedding turns text into a vector; closer is more related. The two refund sentences point almost the same way. Different words, similar meaning: they cluster. The query becomes a vector too, ranked by cosine similarity (angle). Both refund sentences rank first despite few shared words. Keyword search is exact on product codes but misses paraphrases. Embeddings catch paraphrase but may rank exact codes low. Rank by meaning; test paraphrases and exact codes separately.

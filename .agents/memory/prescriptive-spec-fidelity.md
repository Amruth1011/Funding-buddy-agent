---
name: Prescriptive spec fidelity
description: How to treat highly-prescriptive build specs that include verbatim code (algorithms, eval cases, prompts).
---

When a build spec includes exact code — matching algorithms, eval `check()` functions, verbatim system prompts, lookup tables — reproduce it faithfully rather than "improving" it.

**Why:** The Funding Buddy spec defined an LLM-as-judge eval suite whose `check` functions (e.g. `check:_=>true`, `matchScore<=40`) and a `dealSizeVal` table were intentionally non-deterministic tests of model output. A code review flagged these as "vacuous / not meaningful," but they were exact spec requirements — the user asked for faithful reproduction, not reinterpretation.

**How to apply:** Before "fixing" a flagged algorithm/eval/prompt, grep the source spec. If the flagged code is verbatim from the spec, keep it and note it's spec-mandated. Reserve fixes for genuine defects introduced during adaptation (e.g. the browser→backend proxy port), not for the spec author's design choices.

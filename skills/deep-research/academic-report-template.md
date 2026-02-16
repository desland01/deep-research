# [TOPIC]

**Research Date:** [DATE]
**Domains Covered:** [DOMAIN_1], [DOMAIN_2], [DOMAIN_3], ... [DOMAIN_N]
**Total Sources Consulted:** [SOURCE_COUNT]
**Report Version:** 1.0

---

## Executive Summary

<!--
Write 200-300 words. State the core question, the key findings, the primary recommendation,
and an honest confidence assessment. This section should stand alone: a reader who only reads
this section should understand what was researched, what was found, and what to do next.
-->

**Core Question:** [STATE_THE_CENTRAL_RESEARCH_QUESTION]

**Key Findings:**

- [FINDING_1: One sentence summarizing the most important discovery]
- [FINDING_2: One sentence on the second most important finding]
- [FINDING_3: One sentence on the third finding]
- [FINDING_4: Optional fourth finding]
- [FINDING_5: Optional fifth finding]

**Primary Recommendation:** [ONE_PARAGRAPH_RECOMMENDATION]

**Confidence Level:** [HIGH / MODERATE / LOW]

<!--
Confidence criteria:
- HIGH: Multiple independent sources agree, official documentation confirms, tested/verified examples exist
- MODERATE: Several sources agree but some gaps remain, limited independent verification
- LOW: Few sources available, conflicting information, rapidly changing landscape, or heavy reliance on unofficial sources
-->

**Confidence Rationale:** [ONE_SENTENCE_EXPLAINING_WHY_THIS_CONFIDENCE_LEVEL]

---

## 1. Introduction

### 1.1 Problem Statement and Motivation

<!--
Why does this research matter? What decision, project, or initiative prompted it?
Be specific about the practical context driving this investigation.
-->

[PROBLEM_STATEMENT]

### 1.2 Scope and Boundaries

**In scope:**

- [INCLUDED_TOPIC_1]
- [INCLUDED_TOPIC_2]
- [INCLUDED_TOPIC_3]

**Explicitly excluded:**

- [EXCLUDED_TOPIC_1: brief reason for exclusion]
- [EXCLUDED_TOPIC_2: brief reason for exclusion]

### 1.3 Research Questions

<!--
Number each question. These should be specific and answerable, not vague.
Good: "What is the p95 latency of Provider X's streaming API under concurrent load?"
Bad: "Is Provider X fast?"
-->

1. [RESEARCH_QUESTION_1]
2. [RESEARCH_QUESTION_2]
3. [RESEARCH_QUESTION_3]
4. [RESEARCH_QUESTION_N]

---

## 2. Methodology

### 2.1 Search Strategy

<!--
Document how the research was conducted so the reader can assess rigor and reproduce it.
-->

| Parameter | Details |
|-----------|---------|
| Search tools | [e.g., Firecrawl MCP search, Firecrawl scrape, GitHub API] |
| Date range | [e.g., Sources published after January 2025] |
| Query terms | [List primary search queries used] |
| Languages | [e.g., English only] |
| Geographic scope | [e.g., Global, US-focused, etc.] |

### 2.2 Source Evaluation Criteria

Sources were evaluated on the following dimensions:

| Criterion | Weight | Description |
|-----------|--------|-------------|
| Authority | High | Official docs, peer-reviewed papers, recognized experts |
| Recency | High | Published within [TIME_WINDOW], reflecting current state |
| Specificity | Medium | Addresses the exact question, not tangential topics |
| Independence | Medium | Not authored by a vendor about their own product |
| Reproducibility | Medium | Claims backed by code samples, benchmarks, or verifiable data |

### 2.3 Source Distribution

| Source Type | Count | Notes |
|-------------|-------|-------|
| Official documentation | [N] | |
| Academic/research papers | [N] | |
| Technical blog posts | [N] | |
| GitHub repositories | [N] | |
| Conference talks/videos | [N] | |
| Community discussions | [N] | [e.g., Stack Overflow, Discord, forums] |
| Vendor/marketing materials | [N] | [treated with appropriate skepticism] |
| **Total** | **[SOURCE_COUNT]** | |

### 2.4 Limitations of This Research

<!--
Be honest. Every research method has blind spots. Acknowledging them increases credibility.
-->

- [LIMITATION_1: e.g., "No hands-on benchmarking was performed; latency figures are from third-party reports"]
- [LIMITATION_2: e.g., "Pricing information may be outdated; last verified on [DATE]"]
- [LIMITATION_3: e.g., "Limited non-English sources consulted"]

---

## 3. Domain Findings

<!--
Create one subsection (3.1, 3.2, etc.) per research domain.
Each domain was investigated by a separate research agent with a focused scope.
-->

### 3.1 [DOMAIN_1_TITLE]

#### Key Findings

<!--
Each finding should include a citation. Use the format [Source Title](URL) inline,
or use numbered references like [1] that map to the References section.
Prefer inline links for readability when the report will be consumed as markdown.
-->

- [FINDING]: [CITATION]
- [FINDING]: [CITATION]
- [FINDING]: [CITATION]

#### Evidence Quality

<!--
Rate the overall evidence quality for this domain and explain why.
-->

| Rating | Justification |
|--------|--------------|
| **[STRONG / MODERATE / WEAK]** | [Brief explanation, e.g., "Multiple official sources and independent benchmarks confirm these findings"] |

#### Notable Gaps

<!--
What questions in this domain could not be fully answered? What data was missing?
-->

- [GAP_1]
- [GAP_2]

#### Comparison Table

<!--
Include when the domain involves evaluating multiple options, tools, or approaches.
Omit this subsection if not applicable.
-->

| Criterion | Option A | Option B | Option C |
|-----------|----------|----------|----------|
| [CRITERION_1] | [VALUE] | [VALUE] | [VALUE] |
| [CRITERION_2] | [VALUE] | [VALUE] | [VALUE] |
| [CRITERION_3] | [VALUE] | [VALUE] | [VALUE] |
| **Overall** | [RATING] | [RATING] | [RATING] |

---

### 3.2 [DOMAIN_2_TITLE]

#### Key Findings

- [FINDING]: [CITATION]
- [FINDING]: [CITATION]

#### Evidence Quality

| Rating | Justification |
|--------|--------------|
| **[STRONG / MODERATE / WEAK]** | [Explanation] |

#### Notable Gaps

- [GAP_1]

---

### 3.N [DOMAIN_N_TITLE]

<!--
Repeat the domain section structure for each research domain.
Typical reports have 3-6 domain sections.
-->

#### Key Findings

- [FINDING]: [CITATION]

#### Evidence Quality

| Rating | Justification |
|--------|--------------|
| **[STRONG / MODERATE / WEAK]** | [Explanation] |

#### Notable Gaps

- [GAP_1]

---

## 4. Cross-Cutting Analysis

<!--
This is where the report goes beyond summarizing individual domains and performs synthesis.
Look for patterns, contradictions, and interactions across domains.
-->

### 4.1 Common Themes

<!--
Identify findings or patterns that appeared independently in multiple domains.
These carry higher confidence because they were corroborated from different angles.
-->

| Theme | Domains Where Observed | Confidence |
|-------|----------------------|------------|
| [THEME_1] | [DOMAIN_A], [DOMAIN_B] | [HIGH/MODERATE/LOW] |
| [THEME_2] | [DOMAIN_A], [DOMAIN_C] | [HIGH/MODERATE/LOW] |

### 4.2 Contradictions and Tensions

<!--
Where did different domains or sources disagree? Do not paper over disagreements.
Present both sides and, if possible, explain why they diverge.
-->

- **[TENSION_1]:** [Domain X suggests A, while Domain Y suggests B. This may be because...]
- **[TENSION_2]:** [Description of the contradiction and possible explanations]

### 4.3 Dependencies and Interactions

<!--
How do decisions in one domain constrain or enable decisions in another?
Example: "Choosing Provider X for the API layer constrains the authentication options to OAuth 2.0 only."
-->

- [DEPENDENCY_1]
- [DEPENDENCY_2]

### 4.4 Risk Assessment

<!--
Identify the key risks surfaced by the research. Rate each on likelihood and impact.
-->

| Risk | Likelihood | Impact | Mitigation |
|------|-----------|--------|------------|
| [RISK_1] | [HIGH/MED/LOW] | [HIGH/MED/LOW] | [Brief mitigation strategy] |
| [RISK_2] | [HIGH/MED/LOW] | [HIGH/MED/LOW] | [Brief mitigation strategy] |
| [RISK_3] | [HIGH/MED/LOW] | [HIGH/MED/LOW] | [Brief mitigation strategy] |

---

## 5. Synthesis and Recommendations

### 5.1 Primary Recommendation

<!--
State the recommendation clearly and then explain why.
The rationale should reference specific findings from the domain sections.
A reader should be able to trace the recommendation back to evidence.
-->

**Recommendation:** [CLEAR_STATEMENT_OF_WHAT_TO_DO]

**Rationale:** [2-3 paragraphs explaining why, referencing specific findings from Sections 3 and 4]

### 5.2 Alternative Approaches

<!--
Present the alternatives that were considered. Be fair to each.
The reader may have different constraints than those assumed in the primary recommendation.
-->

| Approach | Strengths | Weaknesses | Best When |
|----------|-----------|------------|-----------|
| [PRIMARY: recommended] | [STRENGTHS] | [WEAKNESSES] | [CONDITIONS] |
| [ALTERNATIVE_1] | [STRENGTHS] | [WEAKNESSES] | [CONDITIONS] |
| [ALTERNATIVE_2] | [STRENGTHS] | [WEAKNESSES] | [CONDITIONS] |

### 5.3 Implementation Considerations

<!--
Practical notes for acting on the recommendation. Not a full implementation plan,
but enough to understand the effort, prerequisites, and sequencing.
-->

- **Prerequisites:** [What must be in place before starting]
- **Estimated effort:** [Rough sizing, e.g., "2-3 sprint cycles for a team of 2"]
- **Key decisions to make first:** [Decisions that block implementation]
- **Suggested sequencing:** [What to do first, second, third]

### 5.4 Decision Criteria

<!--
Under what circumstances would the recommendation change? This is critical for making
the report durable. If conditions shift, the reader knows when to re-evaluate.
-->

The primary recommendation should be revisited if any of the following occur:

- [CONDITION_1: e.g., "Provider X raises pricing above $Y/month"]
- [CONDITION_2: e.g., "A competing solution achieves feature parity with lower latency"]
- [CONDITION_3: e.g., "Requirements change to include [SPECIFIC_CAPABILITY]"]

---

## 6. Limitations and Future Research

### 6.1 What This Report Does Not Cover

<!--
Restate scope exclusions and add any areas that turned out to be relevant
but could not be adequately researched within the current scope.
-->

- [EXCLUSION_1]
- [EXCLUSION_2]

### 6.2 Areas of Thin or Conflicting Evidence

<!--
Where was the evidence insufficient to draw strong conclusions?
Be specific about what data would resolve the uncertainty.
-->

- **[AREA_1]:** [What is uncertain and what evidence would help]
- **[AREA_2]:** [What is uncertain and what evidence would help]

### 6.3 Suggested Follow-Up Research

<!--
Concrete next steps for research, not vague suggestions.
Include specific questions and, where possible, suggested approaches.
-->

1. **[FOLLOW_UP_1]:** [Specific question to answer, suggested method]
2. **[FOLLOW_UP_2]:** [Specific question to answer, suggested method]
3. **[FOLLOW_UP_3]:** [Specific question to answer, suggested method]

---

## 7. References

<!--
Organize references by domain for easy navigation.
Every claim in the report should trace back to a reference here.

Reference format:
- [N] **Title** — URL — Accessed [DATE] — Type: [official docs / paper / blog / repo / discussion / vendor] — Relevance: [HIGH/MEDIUM/LOW]
-->

### [DOMAIN_1_TITLE]

- [1] **[Source Title]** | [URL] | Accessed [DATE] | Type: [SOURCE_TYPE] | Relevance: [HIGH/MEDIUM/LOW]
- [2] **[Source Title]** | [URL] | Accessed [DATE] | Type: [SOURCE_TYPE] | Relevance: [HIGH/MEDIUM/LOW]

### [DOMAIN_2_TITLE]

- [3] **[Source Title]** | [URL] | Accessed [DATE] | Type: [SOURCE_TYPE] | Relevance: [HIGH/MEDIUM/LOW]
- [4] **[Source Title]** | [URL] | Accessed [DATE] | Type: [SOURCE_TYPE] | Relevance: [HIGH/MEDIUM/LOW]

### [DOMAIN_N_TITLE]

- [N] **[Source Title]** | [URL] | Accessed [DATE] | Type: [SOURCE_TYPE] | Relevance: [HIGH/MEDIUM/LOW]

---

## Appendices

<!--
Include appendices only when there is substantial supplementary data that would
disrupt the flow of the main report. Each appendix should be self-contained.
Omit this entire section if no appendices are needed.
-->

### Appendix A: [TITLE]

<!-- Example: Detailed Feature Comparison Matrix -->

| Feature | Option A | Option B | Option C | Option D |
|---------|----------|----------|----------|----------|
| [FEATURE_1] | [DETAIL] | [DETAIL] | [DETAIL] | [DETAIL] |
| [FEATURE_2] | [DETAIL] | [DETAIL] | [DETAIL] | [DETAIL] |

### Appendix B: [TITLE]

<!-- Example: Pricing and Cost Analysis -->

| Tier | Monthly Cost | Included Usage | Overage Rate | Notes |
|------|-------------|---------------|-------------|-------|
| [TIER_1] | [COST] | [USAGE] | [RATE] | [NOTES] |
| [TIER_2] | [COST] | [USAGE] | [RATE] | [NOTES] |

### Appendix C: [TITLE]

<!-- Example: Technical Specifications or Configuration Details -->

[SUPPLEMENTARY_CONTENT]

---

*Report generated via Deep Research Protocol. [AGENT_COUNT] research agents across [DOMAIN_COUNT] domains, synthesized into a unified analysis.*

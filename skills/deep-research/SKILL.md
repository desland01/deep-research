---
name: deep-research
description: "Use when evaluating technologies, making architectural decisions, comparing options across multiple dimensions, or any research task requiring 5+ web searches across multiple domains. Triggers on phrases like 'research this', 'figure out the best way', 'compare options for', or 'what are our choices'. NOT for simple factual lookups, codebase exploration, or tasks where you already have enough context."
argument-hint: [topic or question]
---

# Deep Research Protocol (3-Stage Pipeline)

Autonomous multi-agent research workflow producing academic-level reports. Three stages: Research, Synthesis, Report. Each stage writes to disk. Parent never touches raw output from any stage.

## Why This Exists

Raw research agent output can exceed 600K tokens. If the parent reads it (via TaskOutput or inline), context gets crushed and downstream agents never launch. This protocol keeps the parent context clean by using disk files as the handoff layer between all three stages.

## The Rule

**Parent (you) must NEVER:**
- Read TaskOutput from research agents or synthesis agents
- Paste findings from any agent into another agent's prompt
- Read raw JSONL output files
- Read research or synthesis markdown files directly

**Parent (you) CAN:**
- Check completion status via task notifications (automatic)
- Read the final report on disk after Stage 3 completes
- Verify files exist using Glob
- Grep for structural markers (headers, citations) without reading full content

## Protocol

### Step 1: Decompose

Split the research question into 3-6 independent domains. Each domain becomes one research agent. Domains should be non-overlapping but collectively exhaustive.

Example decomposition for "Best voice AI provider for our app":
- Domain 1: Provider landscape and feature comparison
- Domain 2: Pricing models and cost projections
- Domain 3: React Native integration complexity
- Domain 4: Latency, reliability, and production readiness
- Domain 5: Privacy, compliance, and data handling

### Step 2: Dispatch Research Agents (parallel, background)

Launch all research agents in parallel with `run_in_background: true`.

Each research agent writes to: `docs/plans/YYYY-MM-DD-{domain-slug}-research.md`

Use the Research Agent Prompt Template below. Every prompt MUST include:
- Numbered questions to answer (3-5 per agent)
- Firecrawl MCP tool instructions (agents do not inherit MCP context)
- Suggested search queries (3-5 per agent)
- The exact output file path
- Instructions to include source URLs for every claim

### Step 3: Wait for Research Completion

Do nothing. Task notifications arrive automatically when agents complete. Do NOT poll, do NOT read output files. Wait until all research agents report completion.

### Step 4: Dispatch Synthesis Agents (parallel, background)

After ALL research agents complete, launch synthesis agents with `run_in_background: true`.

**One synthesis agent per research agent.** This is a strict 1:1 mapping. Each synthesis agent reads exactly ONE research file and produces ONE synthesis file. Never assign multiple research files to a single synthesis agent.

Each synthesis agent reads from: `docs/plans/YYYY-MM-DD-{domain-slug}-research.md`
Each synthesis agent writes to: `docs/plans/YYYY-MM-DD-{domain-slug}-synthesis.md`

Use the Synthesis Agent Prompt Template below. Every prompt MUST include:
- The exact research file path to READ
- The exact synthesis file path to WRITE
- Instructions to distill, organize, cite, and assess source quality
- Instructions to flag gaps and contradictions

**Why 1:1?** Each domain deserves dedicated attention. Combining domains in synthesis loses nuance and produces shallow analysis.

### Step 5: Dispatch Report Builder (single agent, background)

After ALL synthesis agents complete, launch ONE report builder agent with `run_in_background: true`.

The report builder reads ALL synthesis files and produces a single comprehensive report.

Report builder reads from: All `docs/plans/YYYY-MM-DD-*-synthesis.md` files
Report builder writes to: `docs/plans/YYYY-MM-DD-{overall-topic}-report.md`
Report builder references: `~/.claude/skills/deep-research/academic-report-template.md`

Use the Report Builder Prompt Template below. The report builder focuses on cross-cutting analysis, theme identification, and actionable recommendations. It does NOT re-analyze raw research. It works exclusively from the synthesized domain summaries.

### Step 6: Verify and Report

After the report builder completes:

1. Verify deliverables exist on disk (Glob for the report file)
2. Grep for structural markers: `## Executive Summary`, `## References`, `## 2. Methodology`
3. Grep for citation presence (source URLs in References section)
4. Report to user: what was researched, where the report lives, key top-level findings (2-3 sentences max)

The user reads the report on disk. Do NOT paste report content into the chat.

## Agent Limits

| Constraint | Value |
|-----------|-------|
| Max parallel research agents | 6 |
| Max parallel synthesis agents | 6 (1:1 with research agents) |
| Report builder agents | 1 (always single) |
| Research agent output | `docs/plans/YYYY-MM-DD-{domain}-research.md` |
| Synthesis agent output | `docs/plans/YYYY-MM-DD-{domain}-synthesis.md` |
| Report builder output | `docs/plans/YYYY-MM-DD-{topic}-report.md` |
| Parent reads raw output | NEVER (research or synthesis) |
| Parent reads final report | YES (after Step 6 verification) |

## Key Principles

| Principle | Rationale |
|-----------|-----------|
| Disk files as handoff layer | Prevents context flooding between stages |
| 1:1 synthesis mapping | Each domain gets dedicated analytical attention |
| Report builder works from syntheses only | Cross-cutting analysis, not domain re-reading |
| Academic rigor | Every claim needs a citation, methodology documented, limitations acknowledged |
| Background execution for all agents | Parent stays responsive, agents run in parallel |
| Firecrawl MCP for web research | Consistent tool usage, agents don't inherit MCP context |
| All findings include source URLs | Traceability and verifiability of claims |
| Report should be externally shareable | Quality bar: someone outside the team can read and learn from it |

## Template: Research Agent Prompt

```
You are a technical researcher. Your job is to thoroughly investigate [DOMAIN].

Questions to answer:
1. [Question 1]
2. [Question 2]
3. [Question 3]
4. [Question 4 - optional]
5. [Question 5 - optional]

Research method:
- Use Firecrawl MCP tools for all web search and URL scraping
- `mcp__firecrawl-mcp__firecrawl_search` for web search (use `query` param)
- `mcp__firecrawl-mcp__firecrawl_scrape` for reading specific URLs (use `url` param)
- Reference `~/.claude/skills/deep-research/firecrawl-reference.md` for tool patterns and params
- Suggested searches: "[query 1]", "[query 2]", "[query 3]"

Output requirements:
- Write ALL findings to `docs/plans/YYYY-MM-DD-{domain-slug}-research.md` using the Write tool
- Structure with clear H2/H3 headers and tables where data is comparable
- Include source URLs for EVERY factual claim (inline or footnote style)
- Include direct quotes from official documentation where relevant
- Note contradictions between sources
- Never use em dashes (use commas, periods, or restructure sentences)
- End with a "Sources" section listing all URLs consulted with brief descriptions
```

## Template: Synthesis Agent Prompt

```
You are an analytical synthesizer. Your job is to distill raw research into a focused, well-organized domain summary.

Input: Read the research document at `docs/plans/YYYY-MM-DD-{domain-slug}-research.md` using the Read tool.

Output: Write your synthesis to `docs/plans/YYYY-MM-DD-{domain-slug}-synthesis.md` using the Write tool.

Synthesis requirements:
1. **Key Findings** (bulleted, 5-10 items): The most important facts and conclusions from the research
2. **Thematic Organization**: Group findings by theme, not by source. Use H2 headers for each theme.
3. **Evidence Quality Assessment**: For each major claim, note:
   - Number of independent sources confirming it
   - Source credibility (official docs, peer-reviewed, blog post, forum, marketing material)
   - Recency (when was this information published or last updated?)
4. **Gaps and Contradictions**: What questions remain unanswered? Where do sources disagree?
5. **Citations**: Preserve all source URLs from the research document. Every claim must trace back to a source.
6. **Domain-Specific Recommendations**: Based on the evidence, what are the clear takeaways for this domain?

Style rules:
- Never use em dashes (use commas, periods, or restructure sentences)
- Tables for comparisons and structured data
- Concise paragraphs (3-4 sentences max)
- No filler, no hedging language, no sycophancy
- Write for a technical audience that wants actionable information
```

## Template: Report Builder Prompt

```
You are an academic research report writer. Your job is to produce a comprehensive, externally-shareable research report from multiple domain syntheses.

Input: Read ALL synthesis files matching `docs/plans/YYYY-MM-DD-*-synthesis.md` using the Read tool.
Template: Read the report template at `~/.claude/skills/deep-research/academic-report-template.md` using the Read tool.

Output: Write the final report to `docs/plans/YYYY-MM-DD-{overall-topic}-report.md` using the Write tool.

Report structure (follow the academic report template):
1. **Executive Summary** (200-300 words): Core question, key findings, primary recommendation, confidence level
2. **Introduction**: Problem statement, scope and boundaries, numbered research questions
3. **Methodology**: Search strategy, source evaluation criteria, source distribution by type, limitations
4. **Domain Findings**: One major section per synthesis file. Key findings with citations, evidence quality, notable gaps.
5. **Cross-Cutting Analysis**: Common themes across domains, contradictions, dependencies, risk assessment matrix
6. **Synthesis and Recommendations**: Primary recommendation with rationale, alternatives table, implementation considerations, decision criteria for when to revisit
7. **Limitations and Future Research**: Exclusions, thin evidence areas, suggested follow-up research
8. **References**: All source URLs organized by domain, with title, access date, type, and relevance rating

Quality standards:
- Every factual claim must have a citation (URL or source reference)
- Distinguish between established facts, expert opinions, and emerging trends
- Quantify where possible (costs, latency numbers, adoption percentages)
- Acknowledge uncertainty explicitly rather than presenting speculation as fact
- The report should stand alone: a reader with no prior context should understand it fully

Style rules:
- Never use em dashes (use commas, periods, or restructure sentences)
- Professional, direct tone. No filler or hedging.
- Tables for all comparative data
- Use H2 for major sections, H3 for subsections
- Target length: 2,000-5,000 words depending on complexity
```

## Anti-Patterns

| Do NOT do this | Do this instead |
|---------------|-----------------|
| Read TaskOutput from any agent | Wait for task notifications, then check disk |
| Paste research into synthesis prompt | Tell synthesis agent which file to Read from disk |
| Assign 2+ research files to one synthesis agent | Maintain strict 1:1 mapping |
| Skip the report builder for "simple" research | Always run all 3 stages. The report builder adds cross-cutting analysis. |
| Read the research or synthesis files yourself | Only read the final report after Step 6 |
| Launch synthesis before ALL research completes | Wait for every research agent to finish |
| Launch report builder before ALL synthesis completes | Wait for every synthesis agent to finish |
| Omit Firecrawl instructions from research agents | Agents do not inherit MCP context. Always spell it out. |
| Omit source URLs | Every claim must trace to a URL |

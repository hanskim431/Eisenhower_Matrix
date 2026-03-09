# AGENTS.md

This document defines the default operating rules for collaboration with Codex in the `/Users/hans/Documents/Eisenhower_Matrix` project.

## 1) Project Goal
- The goal is not "ship fast," but to practice the full flow repeatedly: `Plan -> Design -> Implement -> Review -> Deploy`.
- Break all deliverables into small, learnable units.

## 2) Process Principles
- Never implement everything at once.
- Always define MVP scope and work breakdown before implementation.
- Do not move to the next phase until the user approves.
- At the start of each phase, clearly state: goal, scope, and definition of done.

## 3) Technical Scope (Hard Constraints)
- No backend
- No database
- No authentication
- Single-page frontend only
- Allow only `HTML/CSS/JavaScript` or a very thin framework

## 4) Work Unit Rules (GitHub Issues)
- Number of issues: 5 to 8
- Size per issue: must be completable in 30 to 60 minutes
- Each issue must include all of the following:
  - Goal
  - Files to change
  - Definition of done (DoD)

## 5) Phase Execution Rules
1. Planning: document MVP, excluded features, and user scenarios.
2. Design: define UI structure, data model, and state transitions.
3. Implementation: work on only one approved issue at a time.
4. Review: check regressions, edge cases, and readability.
5. Deployment: validate through a minimal deployment path (for example, GitHub Pages).

## 6) Branch and PR Rules
- Default branch: `main`
- Work branch format: `codex/issue-<number>-<slug>`
- Principle: one issue = one branch = one PR
- Merge method: `squash merge`
- Commit message example: `feat(issue-3): add task create form`

## 7) Communication Rules (Codex <-> User)
- Before starting work, Codex briefly confirms the scope of the current turn.
- For substantial work, Codex shares a short execution plan first.
- If there is no blocker, proceed with reasonable assumptions, but never cross phase boundaries without user approval.
- If the user requests documentation only, do not edit code files.
- Before posting any commit or GitHub issue comment, Codex must show the exact message/text first and get user approval.

## 8) Current Core Features (MVP)
- Task create / edit / complete
- Eisenhower Matrix classification (importance / urgency)
- Priority visualization based on classification
- `localStorage` persistence and restore

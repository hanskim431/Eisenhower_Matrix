# AGENTS.md

This document defines the default operating rules for collaboration with Codex in the `/Users/hans/Documents/Eisenhower_Matrix` project.

## 1) Project Goal
- The goal is not "ship fast," but to practice the full flow repeatedly: `Plan -> Design -> Implement -> Review -> Deploy`.
- Break all deliverables into small, learnable units.

## 2) Process Principles
- Never implement everything at once.
- Always define the target scope, excluded scope, and work breakdown before implementation.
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
1. Planning: document target scope, excluded features, and user scenarios.
2. Design: define UI structure, data model, and state transitions.
3. Implementation: work on only one approved issue at a time.
4. Review: check regressions, edge cases, and readability.
5. Deployment: validate through a minimal deployment path (for example, GitHub Pages).

## 6) Branch and PR Rules
- Default branch: `main`
- Work branch format: `codex/issue-<number>-<slug>`
- Principle: one issue = one branch = one PR
- Close the work branch when the PR is merged.
- Merge method: `squash merge`
- Commit message pattern: `<type>(issue-<number>): <summary>`
- `summary` must be written in Korean.
- Commit message examples:
  - `docs(issue-3): 문서 위치 및 네이밍 규칙 정리`
  - `chore(issue-3): 이슈 단위 작업 규칙 문서 추가`
- PR body must use the template below.
- Lines not related to the current work may be removed from the template.
- For feature-only work, lines from `버그 수정` to `파일 혹은 폴더 삭제` may be removed.

```md
## 개요

Closes [이슈 번호]

## PR 유형

어떤 변경 사항이 있나요?

- [x] 새로운 기능 추가
- [x] 버그 수정
- [x] CSS 등 사용자 UI 디자인 변경
- [x] 코드에 영향을 주지 않는 변경사항(오타 수정, 탭 사이즈 변경, 변수명 변경)
- [x] 코드 리팩토링
- [x] 주석 추가 및 수정
- [x] 문서 수정
- [x] 테스트 추가, 테스트 리팩토링
- [x] 빌드 부분 혹은 패키지 매니저 수정
- [x] 파일 혹은 폴더명 수정
- [x] 파일 혹은 폴더 삭제

## 작업 내용

<!-- 작업 사항에 대한 설명을 적어주세요 -->
```

## 7) Communication Rules (Codex <-> User)
- Before starting work, Codex briefly confirms the scope of the current turn.
- For substantial work, Codex shares a short execution plan first.
- If there is no blocker, proceed with reasonable assumptions, but never cross phase boundaries without user approval.
- If the user requests documentation only, do not edit code files.
- Before posting any commit or GitHub issue comment, Codex must show the exact message/text first and get user approval.

## 8) Current Core Features
- Source of truth: `docs/mvp-scope.md`
- Although the filename remains for reference continuity, treat `docs/mvp-scope.md` as the canonical baseline scope document and update summaries when conflicts appear.

## 9) Structure Evolution Rules
- Start from the simplest structure that can implement the approved scope.
- Do not pre-split files/folders for unimplemented or speculative features.
- Split structure only when complexity is observed during implementation (readability drop, repeated logic, or frequent merge conflicts).
- Keep one clear app entry point and evolve internals incrementally.
- When splitting, preserve behavior first and document the new ownership/responsibility of each module.
- Keep concrete directory/file layouts in `docs/design/project-structure.md`; keep `AGENTS.md` focused on stable high-level rules.

## 10) Documentation Execution Rules
- If work is completed for a documented category in `docs/`, create or update the matching document in the same turn.
- Mapping rule:
  - Design work -> `docs/design/`
  - Implementation work -> `docs/implementation/`
  - Review work -> `docs/review/`
  - Deployment work -> `docs/deploy/`
  - Architecture decision work -> `docs/decisions/` (ADR)
  - Incident/fix guide work -> `docs/troubleshooting/`
- Do not defer documentation to a later issue when the related work was already performed.
- For security troubleshooting docs, always specify the reference commit(s) and avoid line-number-dependent evidence. Prefer "commit + file path + code snippet" as the source of truth.

## 11) Glossary Rules
- Glossary location: `docs/glossary.md`
- When a new thread starts and `AGENTS.md` is loaded, read `docs/glossary.md` in the same pass.
- If a custom term is added or changed, update `docs/glossary.md` in the same turn.

## 12) Thread Boot Checklist
- Do not infer current project status from README "current stage" text.
- Infer current status from issue/design records under `docs/`.
- Startup read order:
  1. `README.md` (project overview only, not status source)
  2. `AGENTS.md`
  3. `docs/glossary.md`
  4. `docs/mvp-scope.md`
  5. latest files in `docs/goal-scope-dod/` (by issue number)
  6. related docs in `docs/design/`
  7. related docs in `docs/decisions/` (ADR)
- Next-task decision rule:
  - Prioritize the latest approved issue scope.
  - Do not move to next issue/phase without explicit user approval.

## 13) Issue Start/Done Checklist
- Before starting an issue:
  - Confirm Goal/Scope/DoD for that issue.
  - Confirm the current branch is the issue branch.
  - Confirm work does not cross approved phase boundaries.
- After finishing an issue:
  - Confirm all changes are within issue scope.
  - Confirm related documentation is updated in the same turn (if applicable).
  - Confirm user approval before moving to the next issue.

## 14) Security Rendering Rules
- Never inject user-provided strings into `innerHTML`.
- Default rendering approach for user content:
  - Build DOM nodes with `createElement`.
  - Insert user strings with `textContent`.
  - Update containers with `replaceChildren`.
- If `innerHTML` is unavoidable, use an approved sanitizer/escaping path and document why the exception is necessary in the same PR.

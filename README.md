# Eisenhower Matrix Dashboard

개인 대시보드형 메모/체크 앱 프로젝트입니다.

## 서비스 화면
- GitHub Pages에 배포된 현재 서비스 화면입니다.

![Eisenhower Matrix 앱 화면](docs/imges/app-preview.png)

## 배포
- 배포 URL : [Eisenhower Matrix GitHub Pages](https://hanskim431.github.io/Eisenhower_Matrix/)

## 프로젝트 목표
- 여러 개의 세션으로 작업하더라도 맥락을 잃지 않도록 문서화 구조와 기록 방식을 함께 설계하고 검증하는 것을 목표로 합니다.
- 빠른 완성보다 바이브 코딩을 통해 `기획 -> 설계 -> 구현 -> 리뷰 -> 배포` 전 범위를 반복 학습하는 것을 목표로 합니다.

## 핵심 기능 (MVP)
- 할 일 등록 / 수정 / 완료 / 삭제
- 중요도/긴급도 기반 아이젠하워 매트릭스 분류
- 분류 결과 기반 우선순위 시각화
- `localStorage` 기반 저장/복원

## 작업 플로우
- 개발자는 이슈마다 별도 Codex 스레드를 열어 작업을 진행했습니다.
- 구현 스레드는 각 GitHub 이슈와 1:1로 대응하고, 문서 리뷰/코드 리뷰/보안 리뷰는 별도 검토 스레드로 분리했습니다.
- 이 구조를 통해 "한 이슈 = 한 작업 단위 = 한 스레드" 원칙과, 작업 스레드와 검토 스레드를 분리하는 방식을 연습했습니다.

![작업 플로우 다이어그램](docs/imges/workflow-overview.png)

## 파일 구조
- 목적에 맞는 문서를 분리하고, 각 문서의 역할과 기록 시점을 `AGENTS.md`에 규칙으로 정리했습니다.
- 이 구조를 통해 새로운 작업을 위해 만든 Codex 스레드 세션도 현재 진행 상황, 현재 목표, 최종 목표를 빠르고 정확하게 이해할 수 있도록 구성했습니다.

```text
/
├─ index.html
├─ assets/
│  └─ styles.css
├─ src/
│  ├─ main.js
│  ├─ matrix.js
│  ├─ state.js
│  ├─ storage.js
│  └─ ui.js
├─ docs/
│  ├─ glossary.md
│  ├─ mvp-scope.md
│  ├─ goal-scope-dod/
│  ├─ design/
│  ├─ implementation/
│  ├─ review/
│  ├─ deploy/
│  ├─ decisions/
│  └─ troubleshooting/
├─ AGENTS.md
└─ README.md
```

## 문서 규칙
- [AGENTS.md](AGENTS.md)
  - Codex와 협업할 때 따라야 하는 기본 운영 규칙을 정의합니다.
  - 새 스레드를 시작할 때 먼저 읽고, 작업 범위, 브랜치 규칙, 문서 기록 규칙, 단계 이동 제한을 확인합니다.
- [docs/glossary.md](docs/glossary.md)
  - 프로젝트에서 사용하는 용어의 공통 의미를 고정합니다.
  - 새 용어가 생기거나 기존 용어 의미가 바뀔 때 즉시 기록합니다.
- [docs/mvp-scope.md](docs/mvp-scope.md)
  - MVP 범위, 제외 범위, 수용 기준의 기준 문서입니다.
  - 기획 범위를 정리하거나 README/AGENTS와 MVP 설명이 어긋날 때 기준으로 사용합니다.
- [docs/goal-scope-dod/](docs/goal-scope-dod)
  - 이슈 단위 목표, 범위, 완료 조건을 기록합니다.
  - 각 이슈를 시작하기 전에 먼저 작성하거나 갱신해 이번 턴의 작업 경계를 고정합니다.
- [docs/design/](docs/design)
  - UI 구조, 데이터 모델, 상태 전이, 프로젝트 구조 같은 설계 결정을 기록합니다.
  - 설계 단계에서 작성하고, 구현 중 설계 기준이 바뀌면 같은 턴에 함께 갱신합니다.
- [docs/implementation/](docs/implementation)
  - 구현 이슈에서 실제로 바뀐 내용과 범위를 남깁니다.
  - 구현 작업이 끝난 턴에 관련 코드 변경과 함께 기록합니다.
- [docs/review/](docs/review)
  - 회귀, 엣지 케이스, 가독성, UX 폴리싱 같은 리뷰 결과를 정리합니다.
  - 리뷰 단계 이슈를 수행한 턴에 기록합니다.
- [docs/deploy/](docs/deploy)
  - 배포 설정, 배포 결과, 검증 기록을 남깁니다.
  - 배포 단계 작업을 수행하거나 실제 배포 완료를 확인한 턴에 기록합니다.
- [docs/decisions/](docs/decisions)
  - 구조나 규칙에 대한 핵심 의사결정을 ADR 형식으로 남깁니다.
  - 단순 구현 메모가 아니라, 이후 스레드에서도 계속 따라야 하는 결정이 생겼을 때 기록합니다.
- [docs/troubleshooting/](docs/troubleshooting)
  - 문제 원인, 수정 방식, 재발 방지 힌트를 남기는 트러블슈팅 문서입니다.
  - 이슈 진행 중 문제를 해결했고, 이후 스레드에서도 같은 문제를 다시 추적할 가능성이 있을 때 기록합니다.

## 스레드 시작 순서
- 새 Codex 스레드는 아래 순서로 문서를 읽고 현재 맥락을 복원합니다.
- 이 순서는 포괄적이고 넓은 결정부터, 현재 이슈에 가까운 디테일하고 확정된 결정까지 차례대로 파악할 수 있도록 설계했습니다.
- 현재 상태는 README의 설명이 아니라 `docs/` 아래 실행 문서를 기준으로 판단합니다.
1. [README.md](README.md) : 프로젝트 개요, 목표 파악
2. [AGENTS.md](AGENTS.md) : 협업 규칙, 단계 이동 제한, 브랜치 규칙, 문서 기록 규칙 파악
3. [docs/glossary.md](docs/glossary.md) : 프로젝트에서 사용하는 용어의 의미 파악
4. [docs/mvp-scope.md](docs/mvp-scope.md) : 최종적으로 무엇을 MVP로 만들고 무엇을 제외하는지 범위 파악
5. [docs/goal-scope-dod/](docs/goal-scope-dod) 문서 : 현재 이슈의 목표, 작업 범위, 완료 조건 파악
6. [docs/design/](docs/design) 문서 : 현재 이슈와 연결된 UI 구조, 데이터 모델, 상태 전이, 프로젝트 구조 설계 파악
7. [docs/decisions/](docs/decisions) 문서 : 이미 확정된 구조적 의사결정과 예외 없는 규칙 파악

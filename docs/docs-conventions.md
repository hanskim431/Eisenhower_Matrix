# 문서 위치 및 네이밍 규칙

## 1. 목적
- 문서 작성 시 위치와 파일명을 빠르게 결정할 수 있도록 공통 규칙을 정의한다.
- 이 규칙은 이슈 진행 중 문서 일관성을 유지하기 위한 기준이다.

## 2. `docs/` 하위 분류 규칙
- `docs/mvp-scope.md`
  - 프로젝트 전체 기준 기능 범위/제외 범위/수용 기준을 관리한다.
- `docs/glossary.md`
  - 프로젝트 합의 용어와 의미를 관리한다.
- `docs/goal-scope-dod/`
  - 이슈 단위 목표/범위/완료 조건 문서를 관리한다.
  - 한 이슈당 한 파일을 원칙으로 한다.
- `docs/design/`
  - 구현 전 설계 산출물(UI 흐름, 데이터 모델, 상태 전이, 구조 설계)을 관리한다.
- 실행 문서(`Execution Docs`)
  - `docs/implementation/`: 이슈 단위 구현 메모를 관리한다. (무엇을 바꿨는지, 어떤 파일을 수정했는지)
  - `docs/review/`: 이슈 단위 리뷰 결과를 관리한다. (회귀/엣지 케이스/가독성 점검)
  - `docs/deploy/`: 배포 절차와 배포 체크리스트를 관리한다.
  - `docs/decisions/`: 구조/규칙 관련 핵심 의사결정 기록(ADR)을 관리한다.
  - `docs/troubleshooting/`: 반복 이슈와 해결 방법을 관리한다.
- `docs/docs-conventions.md`
  - 문서 체계와 네이밍 규칙의 기준 문서로 유지한다.

## 3. 파일 네이밍 규칙
- 공통:
  - 파일명은 소문자 kebab-case를 기본으로 사용한다.
  - 파일 확장자는 `.md`를 사용한다.
  - 공백, 한글 파일명, 특수문자는 사용하지 않는다.
- 이슈 GSD 문서:
  - 패턴: `issue-<number>.md`
  - 예시: `issue-03.md`
- 설계 문서:
  - 패턴: `<topic>.md` (명사 중심, 짧고 명확하게)
  - 예시: `ui-flow.md`, `task-model.md`, `state-transitions.md`, `project-structure.md`, `issue-work-rules.md`
- 구현/리뷰 문서:
  - 패턴: `issue-<number>.md`
  - 예시: `docs/implementation/issue-03.md`, `docs/review/issue-03.md`
- ADR 문서:
  - 패턴: `adr-<number>-<topic>.md`
  - 예시: `adr-001-simple-file-structure.md`
- 트러블슈팅 문서:
  - 패턴: `<topic>.md`
  - 예시: `localstorage-parse-failure.md`

## 4. `goal-scope-dod` 문서 작성 규칙
- 기본 섹션은 `목표`, `범위`, `완료 조건(DoD)`을 유지한다.
- 각 문서에 `완료 체크리스트` 섹션 하나를 추가한다.
- 완료 체크리스트 항목은 해당 문서의 `목표/범위/완료 조건(DoD)` 달성 여부만 검증하도록 작성한다.
- 작업자 행동 규칙(예: 사용자 승인 요청, 프로세스 준수)은 완료 체크리스트에 넣지 않는다.
- 체크리스트는 Markdown 체크박스 문법으로 작성한다.
  - 미완료: `- [ ] 항목`
  - 완료: `- [x] 항목`
- 상태가 바뀌면 기존 항목을 수정해 추적한다. (중복 항목 추가 금지)

## 5. 작성 및 변경 규칙
- 새 문서를 추가할 때는 먼저 목적을 판단한 뒤 하위 폴더를 선택한다.
- 같은 주제의 문서는 중복 생성하지 않고 기존 문서를 갱신한다.
- 문서 제목(H1)은 파일 주제를 명확히 표현하고, 본문 구조는 번호 섹션(`## 1.`, `## 2.`)을 기본으로 한다.
- 문서 이동/이름 변경이 발생하면 참조 문서(README, 관련 설계 문서)도 함께 갱신한다.
- 구현 메모와 ADR은 아래 기준으로 구분한다.
  - 구현 메모(`docs/implementation`): 이슈 단위의 변경 내역과 실행 기록 중심.
  - ADR(`docs/decisions`): 여러 이슈에 영향을 주는 구조적 결정과 결정 이유 중심.

## 6. 현재 기준 예시
```text
docs/
├─ mvp-scope.md
├─ glossary.md
├─ docs-conventions.md
├─ goal-scope-dod/
│  ├─ issue-02.md
│  └─ issue-03.md
├─ design/
│  ├─ ui-flow.md
│  ├─ task-model.md
│  ├─ state-transitions.md
│  ├─ project-structure.md
│  └─ issue-work-rules.md
├─ [실행 문서 Execution Docs]
├─ implementation/
├─ review/
├─ deploy/
├─ decisions/
└─ troubleshooting/
   └─ ...
```

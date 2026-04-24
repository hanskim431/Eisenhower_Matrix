# ADR-001: 단순 파일 분리 구조 채택

## 1. 상태
- 승인됨 (Accepted)

## 2. 결정 일자
- 2026-03-09

## 3. 배경
- 현재 프로젝트는 단일 페이지 프론트엔드의 초기 승인 범위를 빠르게 구현하고, 작은 이슈 단위로 반복 학습하는 것이 목표다.
- 초기 단계에서 과도한 레이어 분리는 이해/진입 비용을 높이고 구현 속도를 늦출 수 있다.
- 동시에 이후 유지보수와 마이그레이션을 고려해 최소한의 책임 분리는 필요하다.

## 4. 결정
- 초기 구현 구조로 `단순 파일 분리 구조`를 채택한다.
- 기준 파일:
  - `index.html`
  - `assets/styles.css`
  - `src/main.js`
  - `src/state.js`
  - `src/storage.js`
  - `src/matrix.js`
  - `src/ui.js`
- 기준 디렉터리 트리:

```text
/
├─ index.html
├─ assets/
│  └─ styles.css
├─ src/
│  ├─ main.js
│  ├─ state.js
│  ├─ storage.js
│  ├─ matrix.js
│  └─ ui.js
├─ docs/
│  ├─ mvp-scope.md
│  ├─ docs-conventions.md
│  ├─ goal-scope-dod/
│  └─ design/
└─ README.md
```

## 5. 근거
- FE 경험이 적은 상태에서도 구조를 빠르게 이해하고 바로 구현에 착수할 수 있다.
- 책임이 다른 코드(상태/저장/분류/UI)를 파일 단위로 나눠 최소한의 변경 격리를 확보할 수 있다.
- 구조 고정을 최소화해 이후 실제 복잡도가 생겼을 때 점진 분리하기 쉽다.

## 6. 결과
- 결정 결과: 승인됨 (Accepted)
- 기대 효과:
  - 초기 구현 속도 향상
  - 파일 탐색/수정 단순화
  - 초기 협업 규칙 적용 용이
- 감수하는 비용:
  - 기능 증가 시 일부 파일 비대화 가능성
  - 중장기적으로 추가 모듈 분리 필요 가능성

## 7. 후속 규칙
- 구조 진화는 `AGENTS.md`의 Structure Evolution Rules를 따른다.
- 구체 디렉터리/파일 배치는 `docs/design/project-structure.md`를 단일 기준으로 유지한다.

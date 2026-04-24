# 프로젝트 구조 설계

## 1. 설계 목적
- 현재 기준 기능을 안정적으로 구현하고 유지할 수 있어야 한다.
- 파일 수를 최소화해 구현 진입 장벽을 낮춰야 한다.
- 이후 유지보수/기능 추가/마이그레이션 시 단계적으로 분리할 수 있어야 한다.

## 2. 설계 원칙
1. 단순 파일 분리 구조로 시작한다. (폴더 최소화, 파일 최소화)
2. 파일은 "기능별 책임" 기준으로만 분리한다.
3. 초기에 상세 아키텍처를 고정하지 않는다.
4. 파일이 비대해질 때만 분리한다.

## 3. 제안 디렉터리 구조(단순 파일 분리 구조)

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

## 4. 파일별 책임(최소 고정)
- `index.html`: 단일 페이지 마크업과 스크립트/스타일 연결.
- `assets/styles.css`: 앱 전체 스타일.
- `src/main.js`: 앱 초기화, 이벤트 연결, 모듈 조합.
- `src/state.js`: Task 상태 관리와 `create/edit/toggleComplete/delete`.
- `src/storage.js`: `localStorage` 저장/복원.
- `src/matrix.js`: 중요도/긴급도 기반 분류와 우선순위 라벨 계산.
- `src/ui.js`: 목록/분면/우선순위 렌더링 및 DOM 갱신.

## 5. 현재 기능 매핑
- Task 생성/수정/완료/삭제:
  - 상태 전이: `src/state.js`
  - 화면 반영: `src/ui.js`
- 아이젠하워 분류:
  - 분류/라벨 계산: `src/matrix.js`
- 우선순위 시각화:
  - 렌더링: `src/ui.js`
- `localStorage` 저장/복원:
  - 직렬화/역직렬화: `src/storage.js`

## 6. 마이그레이션 관점(최소 원칙)
- 저장 데이터에 `version`을 유지해 향후 변경 시 마이그레이션 경로를 남긴다.
- 진입점은 `src/main.js` 하나로 유지해 프레임워크 전환 시 교체 지점을 명확히 한다.
- 현재 구현 기준으로는 `main/state/matrix/ui/storage`까지 분리되어 있으며, `storage.js`가 `localStorage` 저장/복원 책임을 담당한다.

# 이슈 #30 구현 메모

## 1. 구현 목표
- 바닐라 JavaScript만 사용해 목록 재정렬과 매트릭스 분면 이동 드래그앤드롭을 구현한다.
- 드래그 결과가 `tasks` 배열, 화면 렌더링, `localStorage` 저장 데이터에 일관되게 반영되도록 맞춘다.

## 2. 구현 범위
- 목록 영역:
  - 같은 목록 안에서 Task 카드 순서를 드래그앤드롭으로 변경
- 매트릭스 영역:
  - 같은 분면 안에서 위치 재정렬
  - 다른 분면으로 이동 시 `importance`, `urgency`, `quadrant` 갱신
- 공통:
  - 드래그 핸들 기반 시작
  - 최소한의 시각 피드백
  - 새로고침 후 순서/분류 유지

## 3. 변경 파일
- `src/main.js`
  - HTML5 drag events 연결
  - 목록/분면별 드롭 처리
  - 저장 후 재렌더링 연결
- `src/state.js`
  - `reorderTask`
  - `moveTaskToQuadrant`
- `src/ui.js`
  - 드래그 핸들 렌더링
  - Task 카드에 드래그용 데이터 속성/`draggable` 설정
- `assets/styles.css`
  - 드래그 중 카드, 드롭 영역, 삽입 위치 시각 피드백
- `docs/design/ui-flow.md`
  - 목록 재정렬 / 분면 이동 흐름 반영
- `docs/design/state-transitions.md`
  - `reorder`, `moveQuadrant` 전이 규칙 반영

## 4. 구현 메모
- 라이브러리 검토 후 이번 이슈는 외부 의존성 없이 바닐라 JavaScript로 구현했다.
- 목록과 매트릭스는 서로 다른 드래그 표면으로 분리했다.
  - 목록 드래그는 목록 내부 재정렬만 허용
  - 매트릭스 드래그는 분면 내부 재정렬과 분면 간 이동만 허용
- 드래그 시작은 카드 전체가 아니라 드래그 핸들을 눌렀을 때만 허용해 버튼 클릭과 충돌을 줄였다.
- 매트릭스에서 다른 분면으로 드롭되면, 드롭된 분면이 새 분류 기준이 되도록 `importance`, `urgency`, `quadrant`를 함께 갱신한다.
- 전체 앱의 단일 기준 순서는 여전히 `tasks` 배열 순서이며, 목록과 매트릭스는 같은 배열을 다른 방식으로 보여준다.

## 5. 검증 메모
- `node --check src/main.js`
- `node --check src/state.js`
- `node --check src/ui.js`
- 상태 전이 샘플 검증:
  - `reorderTask`로 배열 순서 변경 확인
  - `moveTaskToQuadrant`로 분면 이동 시 분류 값 갱신 확인

## 6. 남은 범위 밖 항목
- 모바일 터치 드래그 UX 최적화
- 정렬/필터/검색 같은 별도 정렬 기능
- 키보드 기반 드래그 접근성 보강

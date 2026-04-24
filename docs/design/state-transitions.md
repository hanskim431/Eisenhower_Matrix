# 상태 전이

## 1. 전이 대상
- `create`
- `edit`
- `toggleComplete`
- `delete`
- `reorder`
- `moveQuadrant`

## 2. 전이 정의

### 2.1 `create`
- 입력 조건(검증):
  - `title.trim().length >= 1`
  - `importance`와 `urgency`가 `{0,1}` 범위
- 상태 변경 전:
  - `tasks: Task[]`
- 상태 변경 후:
  - 새 `Task`를 배열에 추가
  - 파생 필드(`quadrant`) 계산
  - `completed=false`, `editedAt=null`, 타임스탬프 설정
- UI 반영 규칙:
  - 목록에 새 항목 즉시 노출
  - 해당 분면에 즉시 표시
  - 분면 기반 우선순위 텍스트를 즉시 표시

### 2.2 `edit`
- 입력 조건(검증):
  - 대상 `id`가 존재
  - 수정 `title`은 trim 후 비어 있지 않음
  - 수정 `importance/urgency`는 `{0,1}` 범위
- 상태 변경 전:
  - `tasks`에 대상 Task 존재
- 상태 변경 후:
  - 변경 가능 필드(`title`, `importance`, `urgency`) 갱신
  - `quadrant` 재계산
  - `updatedAt=now`, `editedAt=now`
- UI 반영 규칙:
  - 항목 내용이 제자리에서 갱신
  - 분면이 바뀌면 새 분면으로 이동
  - 저장 후 수정 모드 종료

### 2.3 `toggleComplete`
- 입력 조건(검증):
  - 대상 `id`가 존재
- 상태 변경 전:
  - 대상 Task의 `completed` 값 존재
- 상태 변경 후:
  - `completed` 불리언 반전
  - `updatedAt=now`
- UI 반영 규칙:
  - 완료 스타일 즉시 토글
  - 분류 규칙은 유지되므로 분면은 변하지 않음

### 2.4 `delete`
- 입력 조건(검증):
  - 대상 `id`가 존재
- 상태 변경 전:
  - `tasks`에 대상 Task 존재
- 상태 변경 후:
  - 대상 Task를 `tasks`에서 제거(하드 삭제)
- UI 반영 규칙:
  - 목록에서 즉시 제거
  - 분면에서도 즉시 제거
  - 우선순위 개수/표시가 있다면 즉시 재계산

### 2.5 `reorder`
- 입력 조건(검증):
  - 드래그 대상 `id`가 존재
  - 드롭 대상 인덱스를 계산할 수 있음
- 상태 변경 전:
  - `tasks` 배열에 대상 Task 존재
- 상태 변경 후:
  - 대상 Task를 `tasks` 배열의 새 위치로 이동
  - `quadrant`, `importance`, `urgency`는 유지
  - `updatedAt=now`
- UI 반영 규칙:
  - 목록은 새 순서를 즉시 반영
  - 매트릭스는 같은 배열 순서를 기준으로 분면 내부 표시 순서를 다시 계산

### 2.6 `moveQuadrant`
- 입력 조건(검증):
  - 드래그 대상 `id`가 존재
  - 대상 분면 값이 유효함
  - 대상 분면 내부 드롭 인덱스를 계산할 수 있음
- 상태 변경 전:
  - `tasks` 배열에 대상 Task 존재
- 상태 변경 후:
  - 드롭된 분면에 맞게 `importance`, `urgency`, `quadrant`를 갱신
  - 대상 Task를 전체 `tasks` 배열에서 대상 분면 기준 새 위치로 이동
  - `updatedAt=now`
- UI 반영 규칙:
  - 목록은 새 배열 순서와 새 분류 값을 즉시 반영
  - 매트릭스는 대상 분면과 해당 위치를 즉시 반영
  - 우선순위 라벨은 새 분면 기준으로 즉시 갱신

## 3. 엣지 케이스 규칙
- 공백 제목 입력은 거부하고 상태를 변경하지 않는다.
- 존재하지 않는 `id` 액션은 안전하게 무시한다.
- 범위를 벗어난 `importance/urgency` 입력은 거부한다.
- Task가 하나도 없어도 UI는 오류 없이 렌더링된다.
- 유효하지 않은 드롭 또는 드래그 취소는 상태를 변경하지 않는다.
- 같은 위치로 재정렬된 경우에도 오류를 발생시키지 않는다.

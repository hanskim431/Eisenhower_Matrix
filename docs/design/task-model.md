# Task 데이터 모델

## 1. 필드 정의

| 필드 | 한글명 | 타입 | 필수 | 기본값 | 제약 / 의미 |
|---|---|---|---|---|---|
| `id` | 식별자 | `string` | 예 | 생성 시 자동 부여 | `ID-` 접두어 + 영문 대문자/숫자 4자리 형식, 생성 후 불변 |
| `title` | 제목 | `string` | 예 | `""` | `trim()` 후 최소 1자 |
| `importance` | 중요도 | `number` | 예 | `0` | 정수, 허용값: `0` 또는 `1` |
| `urgency` | 긴급도 | `number` | 예 | `0` | 정수, 허용값: `0` 또는 `1` |
| `quadrant` | 분면 | `string` | 예 | 파생값 | 중요도/긴급도 규칙으로 계산 |
| `completed` | 완료 여부 | `boolean` | 예 | `false` | 완료 여부 |
| `createdAt` | 생성 시각 | `string` (ISO datetime) | 예 | 현재 시각 | 생성 시각 |
| `updatedAt` | 갱신 시각 | `string` (ISO datetime) | 예 | 현재 시각 | 수정/완료 토글 시 갱신 |
| `editedAt` | 수정 시각 | `string` (ISO datetime 또는 `null`) | 아니오 | `null` | 수정 성공 시각(수정 전에는 `null`) |

## 2. 분류 규칙(`importance` + `urgency`)
- `(1, 1)` => `DO_NOW` (1사분면)
- `(1, 0)` => `SCHEDULE` (2사분면)
- `(0, 1)` => `DELEGATE` (3사분면)
- `(0, 0)` => `ELIMINATE` (4사분면)

## 3. 분면 기반 우선순위 표시 규칙(UI 계산값)
- `DO_NOW` => "지금 실행" / 최우선 강조
- `SCHEDULE` => "일정화"
- `DELEGATE` => "위임"
- `ELIMINATE` => "제거/보류"
- 위 표시는 저장 필드가 아니라 `quadrant`에서 UI 렌더링 시 계산한다.

## 4. `localStorage` 직렬화 규약

### 4.1 저장 키
- 키: `eisenhower.tasks.v1`

### 4.2 페이로드 구조
```json
{
  "version": 1,
  "tasks": [
    {
      "id": "ID-A1B2",
      "title": "설계 문서 작성",
      "importance": 1,
      "urgency": 0,
      "quadrant": "SCHEDULE",
      "completed": false,
      "createdAt": "2026-03-09T01:00:00.000Z",
      "updatedAt": "2026-03-09T01:00:00.000Z",
      "editedAt": null
    }
  ]
}
```

### 4.3 복원 규칙
- 키가 없으면 빈 Task 배열로 초기화한다.
- JSON 파싱 실패 시 앱이 깨지지 않도록 빈 배열로 복구한다.
- `version`이 미지원이면 MVP 기준으로 빈 배열로 처리한다.
- 기존 저장 데이터의 `id`가 현재 규약(`ID-XXXX`)과 다르면 앱 시작 시 새 규약으로 정규화한다.
- `create/edit/toggleComplete/delete` 성공 시 전체 페이로드를 덮어쓴다.

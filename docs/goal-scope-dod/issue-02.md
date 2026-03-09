# 이슈 #2: 목표 / 범위 / 완료 조건

## 1. 목표
- 구현에 바로 착수할 수 있도록 UI 흐름, Task 데이터 모델, 상태 전이를 정의한다.

## 2. 범위
- 포함:
  - `create`, `edit`, `toggleComplete`, `delete` UI 흐름
  - Task 필드 스키마(필드명/타입/필수 여부/기본값/제약)
  - `importance`와 `urgency` 기반 아이젠하워 분류 규칙
  - `localStorage` 직렬화 포맷과 복원 규약
- 제외:
  - HTML/CSS/JavaScript 구현
  - 백엔드/데이터베이스/인증
  - 고급 이력/감사 기능

## 3. 완료 조건(DoD)
- `create/edit/toggleComplete/delete` 전이가 검증, 상태 변경 전/후, UI 반영 규칙까지 문서화된다.
- Task 필드와 의미가 완전하게 정의된다.
- 분류(`quadrant`) 및 분면 기반 우선순위 표시 규칙이 명시된다.
- `localStorage` 페이로드 구조가 구현 가능한 수준으로 정의된다.

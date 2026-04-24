# 용어사전

## 1. 목적
- 프로젝트에서 합의해 만든 용어를 다음 스레드에서도 동일하게 이해하도록 기준을 제공한다.

## 2. 용어 목록
- `ADR` (`Architecture Decision Record`)
  - 구조/규칙 관련 핵심 의사결정을 기록한 문서.
- `DoD` (`Definition of Done`)
  - 이슈 완료 판단 기준.
- `GSD` (`Goal / Scope / DoD`)
  - 이슈 단위 목표, 범위, 완료 조건을 정리한 문서 형식.
- `기준 기능 범위`
  - 현재 합의된 핵심 기능과 제외 범위를 함께 가리키는 표현.
- `one issue = one branch = one PR`
  - 이슈 단위 작업 격리를 위한 기본 원칙.
- `단순 파일 분리 구조`
  - 초기 구현 구조 원칙. 폴더를 최소화하고 기능 책임 기준으로 파일을 나누는 방식.
- `실행 문서` (`Execution Docs`)
  - 실행 과정에서 생성/갱신되는 문서 묶음.
  - 대상: `docs/implementation/`, `docs/review/`, `docs/deploy/`, `docs/decisions/`, `docs/troubleshooting/`
- `완료 체크리스트`
  - GSD의 목표/범위/DoD 달성 여부를 체크하는 항목 목록.

## 3. 유지 규칙
- 새로운 합의 용어가 생기면 이 문서에 즉시 추가한다.
- 의미가 변경되면 기존 항목을 수정하고, 중복 용어를 만들지 않는다.

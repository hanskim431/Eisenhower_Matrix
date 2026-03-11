# PR 17 XSS 이슈 기록

## 1. 문서 목적
- PR 17에서 발견된 XSS 취약점이 어떤 코드에서 발생했는지 기록한다.
- 해당 코드가 원래 무엇을 하려던 코드였는지와, 왜 취약한 방식으로 구현됐는지 남긴다.
- 같은 유형의 문제가 다음 구현 이슈에서도 반복되지 않도록 원인과 대응 원칙을 정리한다.

## 2. 이슈 개요
- 대상 PR: `#17`
- PR 제목: `feat: issue-5 동적 렌더링 및 입력 폼 제출 구현`
- 관련 이슈: `#5`
- 관련 GSD: [`docs/goal-scope-dod/issue-05.md`](/Users/hans/Documents/Eisenhower_Matrix/docs/goal-scope-dod/issue-05.md)
- 발견된 문제: 사용자 입력인 `task.title`을 `innerHTML`에 직접 주입해 XSS가 가능한 상태로 렌더링했다.

## 3. 문제가 발생한 코드와 역할

### 3.1 할 일 목록 렌더링 코드
아래 코드는 상태에 있는 Task 배열을 할 일 목록 UI로 한 번에 렌더링하기 위한 코드였다.

```js
listEl.innerHTML = tasks
  .map(
    (task) => `
      <li class="task-list-item" data-task-id="${task.id}">
        <div class="task-list-row">
          <span class="task-title">${task.id}. ${task.title}</span>
          <div class="task-btn task-btn--compact">
            <button type="button">삭제</button>
            <button type="button">완료</button>
          </div>
        </div>
      </li>
    `
  )
  .join("");
```

- 실제 위치: [`src/main.js:44`](/Users/hans/Documents/Eisenhower_Matrix/src/main.js:44)
- 목적:
  - `state.tasks`를 순회해 목록용 `<li>` 마크업 문자열을 생성한다.
  - 생성된 문자열을 `#task-list`에 한 번에 넣어 즉시 화면에 반영한다.

### 3.2 매트릭스 분면 렌더링 코드
아래 코드는 분면별로 필터링된 Task를 아이젠하워 매트릭스 UI에 렌더링하기 위한 코드였다.

```js
listEl.innerHTML = filtered
  .map(
    (task) => `
      <li class="quadrant-task-item" data-task-id="${task.id}">
        <div class="quadrant-task-row">
          <span class="quadrant-task-title">${task.id}. ${task.title}</span>
          <div class="task-btn task-btn--compact">
            <button type="button">삭제</button>
            <button type="button">완료</button>
          </div>
        </div>
      </li>
    `
  )
  .join("");
```

- 실제 위치: [`src/main.js:82`](/Users/hans/Documents/Eisenhower_Matrix/src/main.js:82)
- 목적:
  - 특정 분면(`DO_NOW`, `SCHEDULE` 등)에 속한 Task만 골라 분면 카드 내부 목록으로 그린다.
  - 목록 UI와 동일한 방식으로 문자열 템플릿을 만들어 한 번에 DOM에 반영한다.

## 4. 왜 이 코드가 보안 이슈가 되는가
- `task.title`은 사용자 입력 폼의 제목 필드에서 들어오는 값이다.
- 이 값은 `trim()`만 거친 뒤 Task 객체에 저장된다.
- 이후 렌더링 단계에서 HTML 이스케이프 없이 템플릿 문자열 안에 삽입된다.
- 마지막으로 그 문자열이 `innerHTML`로 주입되기 때문에, 브라우저는 제목을 단순 텍스트가 아니라 HTML로 해석할 수 있다.

예를 들어 사용자가 아래와 같이 입력하면:

```html
<img src=x onerror=alert('xss')>
```

제목을 화면에 문자열로 보여주는 것이 아니라, 브라우저가 실제 `<img>` 태그로 파싱한다. 이 경우 의도하지 않은 스크립트 실행 또는 DOM 구조 오염이 발생할 수 있다.

## 5. 이 코드의 원래 의도
- 이 구현은 이슈 #5의 DoD인 "할 일 생성 후 즉시 목록에 표시"를 만족하기 위한 것이었다.
- 목록과 분면 UI를 빠르게 붙이기 위해 `.map(...).join("")`로 마크업 문자열을 만들고 `innerHTML`로 한 번에 렌더링하는 방식을 사용했다.
- 즉, 문제의 핵심은 "사용자 입력을 표시한다"는 요구 자체가 아니라, 그 표시 방법으로 문자열 기반 HTML 주입을 선택한 점이다.

## 6. 왜 이런 문제가 생겼는지

### 6.1 직접적인 구현 원인
- 템플릿 문자열 + `innerHTML` 조합은 짧고 빠르게 작성할 수 있다.
- 목록 아이템 구조가 반복되기 때문에, 초기 구현에서는 가장 손쉬운 렌더링 방식으로 보이기 쉽다.
- 하지만 이 방식은 `task.title` 같은 사용자 입력이 `textContent`처럼 텍스트로만 처리되는 위치에 들어가는지, `innerHTML`처럼 브라우저가 HTML로 해석하는 위치에 들어가는지를 구분하지 못하면 곧바로 XSS 경로가 된다.

### 6.2 작업 맥락 측면의 원인
- 관련 GSD 문서인 [`docs/goal-scope-dod/issue-05.md`](/Users/hans/Documents/Eisenhower_Matrix/docs/goal-scope-dod/issue-05.md)는 입력 검증, Task 생성, 즉시 렌더링이라는 기능 목표를 명확히 적고 있다.
- 반면 렌더링 안전성에 대한 구현 제약은 명시하지 않았다.
- 그 상태에서 실제 작업 요청이 "구현해 줘"에 가까운 형태로 전달되면, 구현자는 보통 가장 짧은 경로로 DoD를 만족시키는 코드를 먼저 선택하게 된다.
- 이번 경우에는 그 빈칸이 `innerHTML` 기반 렌더링 선택으로 이어졌다.

### 6.3 프롬프트/요구사항 관점에서 본 원인 축
이번 이슈의 한 축은 "GSD 문서를 기준으로 구현하되, 특정 제약조건 없이 구현을 요청한 프롬프트"였다.

빠져 있었던 제약 예시는 다음과 같다.
- 사용자 입력은 `innerHTML`에 직접 넣지 않는다.
- 사용자 문자열 출력은 `textContent` 기반으로 처리한다.
- 문자열 기반 HTML 렌더링이 필요하면 공통 이스케이프 함수를 거친다.
- 보안상 민감한 입력 경로는 구현 완료 전에 리뷰 포인트로 별도 확인한다.

즉, 기능 목표는 있었지만 렌더링 안전성에 대한 가드레일이 없었고, 그 결과 "동작은 맞지만 안전하지 않은 구현"이 들어왔다.

## 7. 이번 이슈에서 정리해야 할 4가지

### 7.1 문제 코드 위치와 역할
- 위치:
  - [`src/main.js:49`](/Users/hans/Documents/Eisenhower_Matrix/src/main.js:49)
  - [`src/main.js:87`](/Users/hans/Documents/Eisenhower_Matrix/src/main.js:87)
- 역할:
  - 각각 할 일 목록과 매트릭스 분면에서 Task 제목을 렌더링하는 UI 코드다.

### 7.2 왜 그 방식이 선택됐는지
- 이슈 #5의 목표는 "Task 생성 후 즉시 렌더링"이었다.
- 반복 마크업을 빠르게 만들기 쉬운 `.map(...).join("")` + `innerHTML` 조합이 선택됐다.
- 초기 구현 속도 관점에서는 합리적으로 보였지만, 사용자 입력을 포함하는 순간 안전하지 않았다.

### 7.3 어떤 입력에서 실제로 위험해지는지
- HTML 태그나 이벤트 핸들러를 포함한 제목 입력이 들어오면 위험해진다.
- 예:

```html
<img src=x onerror=alert('xss')>
```

- 이 값이 `task.title`로 저장된 뒤 렌더링되면, 브라우저가 이를 HTML로 해석할 수 있다.

### 7.4 개선 방향
- 우선순위가 높은 개선책:
  - `src/main.js`의 두 렌더링 함수를 `createElement`와 `textContent` 중심의 DOM 생성 방식으로 바꾼다.
- 차선책:
  - 문자열 기반 렌더링을 유지해야 한다면 공통 HTML 이스케이프 함수를 적용한 뒤에만 `innerHTML`을 사용한다.
- 판단 기준:
  - 사용자 입력을 화면에 표시하는 코드에서는 "문자열을 HTML로 넣는 방식"보다 "DOM 노드를 만들고 텍스트를 넣는 방식"을 기본값으로 삼는다.

## 8. 재발 방지 대책
- 문서 대책:
  - 이후 구현 이슈 GSD 또는 구현 프롬프트에 "사용자 입력은 `innerHTML`에 직접 주입하지 않는다" 같은 렌더링/보안 제약을 함께 적는다.
- 리뷰 대책:
  - PR 리뷰 체크리스트에 "사용자 입력이 `innerHTML` 또는 HTML 해석 위치로 들어가는 경로가 없는가"를 고정 항목으로 추가한다.
- 완료 기준 대책:
  - 구현 완료 판단에서 "동작한다"와 "안전하다"를 분리하지 않고 같은 완료 기준으로 다룬다.

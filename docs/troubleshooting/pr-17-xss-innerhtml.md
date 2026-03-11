# PR 17 XSS 이슈 기록

## 1. 문서 목적
- PR 17에서 발생한 XSS 취약점의 원인과 수정 내용을 추적 가능하게 기록한다.
- 코드 위치 표기를 라인 번호가 아닌 "기준 커밋 + 파일 경로"로 고정해 혼선을 방지한다.
- 이후 유사 구현에서 동일한 실수가 반복되지 않도록 재발 방지 기준을 남긴다.

## 2. 기준 시점 및 기준 커밋
- 대상 PR: `#17`
- 관련 이슈: `#5`
- 취약 코드 기준 커밋: `c19b23b` (`feat(issue-5): 할 일 등록과 동적 렌더링 구현`)
- 보안 수정 커밋: `43ee3d5` (`fix(issue-5): innerHTML 제거로 목록 렌더링 XSS 경로 차단`)
- 기준 파일: `src/main.js`

주의:
- 본 문서의 "취약 코드"는 `c19b23b` 시점 기준이다.
- 현재 `main` 또는 이후 커밋에서는 라인이 달라질 수 있으므로 라인 번호를 근거로 사용하지 않는다.

## 3. 이슈 개요
- 발견된 문제:
  - 사용자 입력인 `task.title`을 문자열 템플릿으로 `innerHTML`에 직접 주입했다.
- 영향:
  - 브라우저가 사용자 입력을 텍스트가 아닌 HTML로 해석할 수 있어 XSS 경로가 생긴다.

## 4. 취약 코드(당시 코드 기준)

### 4.1 목록 렌더링 취약 패턴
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

### 4.2 분면 렌더링 취약 패턴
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

## 5. 왜 취약한가
- `task.title`은 사용자 입력이다.
- 입력값을 이스케이프 없이 템플릿 문자열에 넣고, 최종적으로 `innerHTML`로 주입한다.
- 따라서 입력값에 태그/이벤트 핸들러가 포함되면 DOM 파싱 단계에서 실행 경로가 생긴다.

예시 입력:
```html
<img src=x onerror=alert('xss')>
```

## 6. 수정 코드(보안 개선 적용)

### 6.1 핵심 변경
- 문자열 기반 렌더링(`innerHTML`) 제거
- DOM API(`createElement`) + `textContent` 기반으로 렌더링 전환
- 목록/분면 모두 `replaceChildren`로 안전하게 갱신

### 6.2 목록 아이템 생성(수정 후)
```js
function createTaskListItem(task) {
  const item = document.createElement("li");
  item.className = "task-list-item";
  item.dataset.taskId = String(task.id);

  const row = document.createElement("div");
  row.className = "task-list-row";

  const title = document.createElement("span");
  title.className = "task-title";
  title.textContent = `${task.id}. ${task.title}`;

  row.append(title, createActionButtons());
  item.append(row);
  return item;
}

listEl.replaceChildren(...tasks.map(createTaskListItem));
```

### 6.3 분면 아이템 생성(수정 후)
```js
function createQuadrantTaskItem(task) {
  const item = document.createElement("li");
  item.className = "quadrant-task-item";
  item.dataset.taskId = String(task.id);

  const row = document.createElement("div");
  row.className = "quadrant-task-row";

  const title = document.createElement("span");
  title.className = "quadrant-task-title";
  title.textContent = `${task.id}. ${task.title}`;

  row.append(title, createActionButtons());
  item.append(row);
  return item;
}

listEl.replaceChildren(...filtered.map(createQuadrantTaskItem));
```

## 7. 개선 효과
- 사용자 입력이 HTML로 해석되지 않고 일반 텍스트로 렌더링된다.
- 목록/분면 렌더링에서 동일 취약 패턴이 제거됐다.
- 리뷰 시 점검 지점이 명확해졌다:
  - "사용자 입력이 `innerHTML` 경로로 들어가는가?"

## 8. 재발 방지 기준
- 구현 기본값:
  - 사용자 입력 출력은 `textContent`를 기본으로 사용한다.
- 예외 규칙:
  - `innerHTML`이 필요한 경우, sanitizer 또는 이스케이프 경로를 코드 리뷰에서 필수 확인한다.
const initialTasks = [
  {
    id: 1,
    title: "오늘 회의 안건 정리",
    importance: 1,
    urgency: 1,
    quadrant: "DO_NOW",
  },
  {
    id: 2,
    title: "주간 회고 작성",
    importance: 1,
    urgency: 0,
    quadrant: "SCHEDULE",
  },
  {
    id: 3,
    title: "참고 자료 링크 정리",
    importance: 0,
    urgency: 1,
    quadrant: "DELEGATE",
  },
];

const state = {
  tasks: [...initialTasks],
};

function renderTaskList(tasks) {
  const listEl = document.querySelector("#task-list");
  const emptyEl = document.querySelector("#task-list-empty");

  if (!listEl || !emptyEl) {
    return;
  }

  if (!Array.isArray(tasks) || tasks.length === 0) {
    listEl.innerHTML = "";
    emptyEl.hidden = false;
    return;
  }

  emptyEl.hidden = true;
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
}

function renderMatrix(tasks) {
  const quadrantEls = document.querySelectorAll("[data-quadrant]");

  quadrantEls.forEach((quadrantEl) => {
    const quadrantKey = quadrantEl.dataset.quadrant;
    const listEl = quadrantEl.querySelector(".quadrant-list");
    const emptyEl = quadrantEl.querySelector(".quadrant-empty");

    if (!quadrantKey || !listEl || !emptyEl) {
      return;
    }

    const filtered = tasks.filter((task) => task.quadrant === quadrantKey);

    if (filtered.length === 0) {
      listEl.innerHTML = "";
      emptyEl.hidden = false;
      return;
    }

    emptyEl.hidden = true;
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
  });
}

function getNextTaskId(tasks) {
  if (!Array.isArray(tasks) || tasks.length === 0) {
    return 1;
  }

  return Math.max(...tasks.map((task) => task.id)) + 1;
}

function createTask({ title, importance, urgency }) {
  const trimmedTitle = title.trim();
  const nextId = getNextTaskId(state.tasks);

  return {
    id: nextId,
    title: trimmedTitle,
    importance,
    urgency,
    // 분류 계산 로직(#7) 전까지는 임시 기본 분면으로 유지
    quadrant: "DO_NOW",
  };
}

function renderAll() {
  renderTaskList(state.tasks);
  renderMatrix(state.tasks);
}

function bindTaskForm() {
  const formEl = document.querySelector("#task-form");
  const titleEl = document.querySelector("#task-title");
  const importanceEl = document.querySelector("#task-importance");
  const urgencyEl = document.querySelector("#task-urgency");
  const errorEl = document.querySelector("#task-form-error");

  if (!formEl || !titleEl || !importanceEl || !urgencyEl || !errorEl) {
    return;
  }

  formEl.addEventListener("submit", (event) => {
    event.preventDefault();

    const title = titleEl.value.trim();
    if (!title) {
      errorEl.hidden = false;
      titleEl.focus();
      return;
    }

    errorEl.hidden = true;
    const newTask = createTask({
      title,
      importance: importanceEl.checked ? 1 : 0,
      urgency: urgencyEl.checked ? 1 : 0,
    });

    state.tasks.push(newTask);
    renderAll();
    formEl.reset();
    titleEl.focus();
  });
}

bindTaskForm();
renderAll();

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

function createActionButtons() {
  const buttonWrap = document.createElement("div");
  buttonWrap.className = "task-btn task-btn--compact";

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.textContent = "삭제";

  const completeButton = document.createElement("button");
  completeButton.type = "button";
  completeButton.textContent = "완료";

  buttonWrap.append(deleteButton, completeButton);
  return buttonWrap;
}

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

function renderTaskList(tasks) {
  const listEl = document.querySelector("#task-list");
  const emptyEl = document.querySelector("#task-list-empty");

  if (!listEl || !emptyEl) {
    return;
  }

  if (!Array.isArray(tasks) || tasks.length === 0) {
    listEl.replaceChildren();
    emptyEl.hidden = false;
    return;
  }

  emptyEl.hidden = true;
  listEl.replaceChildren(...tasks.map(createTaskListItem));
}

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
      listEl.replaceChildren();
      emptyEl.hidden = false;
      return;
    }

    emptyEl.hidden = true;
    listEl.replaceChildren(...filtered.map(createQuadrantTaskItem));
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

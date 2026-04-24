import { QUADRANT_LABELS } from "./matrix.js";

const quadrantListMap = {
  DO_NOW: document.querySelector("#quadrant-do-now"),
  SCHEDULE: document.querySelector("#quadrant-schedule"),
  DELEGATE: document.querySelector("#quadrant-delegate"),
  ELIMINATE: document.querySelector("#quadrant-eliminate"),
};

const quadrantEmptyMap = {
  DO_NOW: document.querySelector('[data-empty-for="DO_NOW"]'),
  SCHEDULE: document.querySelector('[data-empty-for="SCHEDULE"]'),
  DELEGATE: document.querySelector('[data-empty-for="DELEGATE"]'),
  ELIMINATE: document.querySelector('[data-empty-for="ELIMINATE"]'),
};

const taskListElement = document.querySelector("#task-list");
const taskListEmptyElement = document.querySelector("#task-list-empty");
const taskForm = document.querySelector("#task-form");
const taskTitleInput = document.querySelector("#task-title");
const taskImportanceInput = document.querySelector("#task-importance");
const taskUrgencyInput = document.querySelector("#task-urgency");
const taskSubmitButton = document.querySelector("#task-submit-button");
const taskCancelButton = document.querySelector("#task-cancel-button");
const formModeIndicator = document.querySelector("#form-mode-indicator");
const taskFormError = document.querySelector("#task-form-error");

export function getTaskListElement() {
  return taskListElement;
}

export function getQuadrantListMap() {
  return quadrantListMap;
}

export function bindTaskFormSubmit(handler) {
  taskForm.addEventListener("submit", handler);
}

export function bindTaskAction(handler) {
  taskListElement.addEventListener("click", handler);

  for (const quadrantList of Object.values(quadrantListMap)) {
    quadrantList.addEventListener("click", handler);
  }
}

export function bindCancelEdit(handler) {
  taskCancelButton.addEventListener("click", handler);
}

export function renderApp(state) {
  renderTaskList(state.tasks);
  renderMatrix(state.tasks);
  renderFormMode(state.editingTaskId !== null);
}

export function renderTaskList(tasks) {
  const items = tasks.map((task) => createTaskListItem(task));
  taskListElement.replaceChildren(...items);
  taskListEmptyElement.hidden = tasks.length > 0;
}

export function renderMatrix(tasks) {
  const groupedTasks = {
    DO_NOW: [],
    SCHEDULE: [],
    DELEGATE: [],
    ELIMINATE: [],
  };

  for (const task of tasks) {
    groupedTasks[task.quadrant].push(task);
  }

  for (const quadrant of Object.keys(groupedTasks)) {
    const items = groupedTasks[quadrant].map((task) => createQuadrantListItem(task));
    quadrantListMap[quadrant].replaceChildren(...items);
    quadrantEmptyMap[quadrant].hidden = items.length > 0;
  }
}

export function renderFormMode(isEditing) {
  if (isEditing) {
    formModeIndicator.textContent = "수정 모드";
    formModeIndicator.dataset.mode = "edit";
    taskSubmitButton.textContent = "수정 저장";
    taskCancelButton.hidden = false;
    return;
  }

  formModeIndicator.textContent = "생성 모드";
  formModeIndicator.dataset.mode = "create";
  taskSubmitButton.textContent = "추가";
  taskCancelButton.hidden = true;
}

export function getFormValues() {
  return {
    title: taskTitleInput.value.trim(),
    importance: taskImportanceInput.checked ? 1 : 0,
    urgency: taskUrgencyInput.checked ? 1 : 0,
  };
}

export function setFormValues(task) {
  taskTitleInput.value = task.title;
  taskImportanceInput.checked = task.importance === 1;
  taskUrgencyInput.checked = task.urgency === 1;
}

export function resetForm() {
  taskForm.reset();
}

export function setFormError(message) {
  taskFormError.textContent = message;
}

export function focusTitleInput() {
  taskTitleInput.focus();
}

export function confirmDelete(task) {
  return window.confirm(`"${task.id}. ${task.title}" 작업을 삭제할까요?`);
}

function createTaskListItem(task) {
  const item = document.createElement("li");
  item.className = task.completed ? "task-card is-completed" : "task-card";
  item.dataset.taskId = task.id;
  item.draggable = true;

  const handle = createDragHandle();

  const meta = document.createElement("div");
  meta.className = "task-card-meta";

  const title = document.createElement("strong");
  title.className = "task-card-title";
  title.textContent = `${task.id}. ${task.title}`;

  const description = document.createElement("span");
  description.className = "task-card-description";
  description.textContent = `${QUADRANT_LABELS[task.quadrant]} · ${task.completed ? "완료" : "진행 중"}`;

  meta.append(title, description);

  const actions = document.createElement("div");
  actions.className = "task-actions";
  actions.append(
    createActionButton("수정", "edit", task.id),
    createActionButton("삭제", "delete", task.id),
    createActionButton(task.completed ? "재개" : "완료", "toggle-complete", task.id),
  );

  item.append(handle, meta, actions);
  return item;
}

function createQuadrantListItem(task) {
  const item = document.createElement("li");
  item.className = task.completed ? "quadrant-task is-completed" : "quadrant-task";
  item.dataset.taskId = task.id;
  item.draggable = true;

  const handle = createDragHandle();

  const title = document.createElement("span");
  title.className = "quadrant-task-title";
  title.textContent = `${task.id}. ${task.title}`;

  const actions = document.createElement("div");
  actions.className = "task-actions";
  actions.append(
    createActionButton("수정", "edit", task.id),
    createActionButton("삭제", "delete", task.id),
    createActionButton(task.completed ? "재개" : "완료", "toggle-complete", task.id),
  );

  item.append(handle, title, actions);
  return item;
}

function createActionButton(label, action, taskId) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "task-button";
  button.dataset.action = action;
  button.dataset.taskId = taskId;
  button.textContent = label;
  return button;
}

function createDragHandle() {
  const handle = document.createElement("span");
  handle.className = "drag-handle";
  handle.textContent = "::";
  handle.setAttribute("aria-hidden", "true");
  return handle;
}

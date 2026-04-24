import {
  createInitialState,
  createTask,
  deleteTask,
  findTaskById,
  moveTaskToQuadrant,
  reorderTask,
  toggleTaskComplete,
  updateTask,
} from "./state.js";
import { loadTasks, saveTasks } from "./storage.js";
import {
  bindCancelEdit,
  bindTaskAction,
  bindTaskFormSubmit,
  confirmDelete,
  focusTitleInput,
  getQuadrantListMap,
  getTaskListElement,
  getFormValues,
  renderApp,
  renderFormMode,
  resetForm,
  setFormError,
  setFormValues,
} from "./ui.js";

const state = createInitialState(loadTasks());
const dragState = createDragState();

bindTaskFormSubmit(handleTaskSubmit);
bindCancelEdit(resetFormMode);
bindTaskAction(handleTaskAction);
initializeDragAndDrop();

renderApp(state);

function handleTaskSubmit(event) {
  event.preventDefault();

  const formValues = getFormValues();
  const validationError = validateFormValues(formValues);

  if (validationError) {
    setFormError(validationError);
    focusTitleInput();
    return;
  }

  setFormError("");

  if (state.editingTaskId) {
    updateTask(state, state.editingTaskId, formValues);
    saveTasks(state.tasks);
    resetFormMode();
    renderApp(state);
    return;
  }

  state.tasks.push(createTask(formValues, state.tasks));
  saveTasks(state.tasks);
  resetForm();
  renderApp(state);
}

function handleTaskAction(event) {
  const button = event.target.closest("button[data-action]");

  if (!button) {
    return;
  }

  const { action, taskId } = button.dataset;
  const task = findTaskById(state.tasks, taskId);

  if (!task) {
    return;
  }

  if (action === "edit") {
    enterEditMode(task);
    return;
  }

  if (action === "toggle-complete") {
    toggleTaskComplete(state, task.id);
    saveTasks(state.tasks);
    renderApp(state);
    return;
  }

  if (action === "delete" && confirmDelete(task)) {
    deleteTask(state, task.id);
    saveTasks(state.tasks);
    renderApp(state);
  }
}

function enterEditMode(task) {
  state.editingTaskId = task.id;
  setFormValues(task);
  setFormError("");
  renderFormMode(true);
  focusTitleInput();
}

function resetFormMode() {
  state.editingTaskId = null;
  resetForm();
  setFormError("");
  renderFormMode(false);
}

function validateFormValues(formValues) {
  if (formValues.title.length < 1) {
    return "제목은 한 글자 이상 입력해야 합니다.";
  }

  return "";
}

function initializeDragAndDrop() {
  const taskListElement = getTaskListElement();
  const quadrantListMap = getQuadrantListMap();

  bindDragSource(taskListElement, "list");
  bindDropZone(taskListElement, "list");

  for (const [quadrant, quadrantListElement] of Object.entries(quadrantListMap)) {
    bindDragSource(quadrantListElement, "quadrant", quadrant);
    bindDropZone(quadrantListElement, "quadrant", quadrant);
  }

  document.addEventListener("pointerup", clearPendingHandleTaskId);
  document.addEventListener("dragend", clearPendingHandleTaskId);
}

function bindDragSource(container, surface, quadrant = null) {
  container.addEventListener("pointerdown", handleDragPointerDown);
  container.addEventListener("dragstart", (event) => handleDragStart(event, surface, quadrant));
  container.addEventListener("dragend", handleDragEnd);
}

function bindDropZone(container, surface, quadrant = null) {
  container.addEventListener("dragover", (event) => handleDragOver(event, surface));
  container.addEventListener("drop", (event) => handleDrop(event, surface, quadrant));
}

function handleDragPointerDown(event) {
  const handle = event.target.closest(".drag-handle");
  const taskCard = event.target.closest("[data-task-id]");

  dragState.pendingHandleTaskId = handle && taskCard ? taskCard.dataset.taskId : null;
}

function handleDragStart(event, surface, quadrant) {
  const taskCard = event.target.closest("[data-task-id]");

  if (!taskCard) {
    return;
  }

  if (dragState.pendingHandleTaskId !== taskCard.dataset.taskId) {
    event.preventDefault();
    return;
  }

  dragState.taskId = taskCard.dataset.taskId;
  dragState.surface = surface;
  dragState.sourceQuadrant = quadrant;
  dragState.sourceElement = taskCard;

  taskCard.classList.add("is-dragging");
  event.dataTransfer.effectAllowed = "move";
  event.dataTransfer.setData("text/plain", dragState.taskId);
}

function handleDragOver(event, surface) {
  if (!dragState.taskId || dragState.surface !== surface) {
    return;
  }

  event.preventDefault();
  event.dataTransfer.dropEffect = "move";

  const listElement = event.currentTarget;
  const dropPosition = getDropPosition(listElement, event.clientY);

  applyDropIndicator(listElement, dropPosition);
}

function handleDrop(event, surface, quadrant) {
  if (!dragState.taskId || dragState.surface !== surface) {
    return;
  }

  event.preventDefault();

  const listElement = event.currentTarget;
  const dropPosition = getDropPosition(listElement, event.clientY);

  if (surface === "list") {
    reorderTask(state, dragState.taskId, dropPosition.index);
  } else {
    moveTaskToQuadrant(state, dragState.taskId, quadrant, dropPosition.index);
  }

  saveTasks(state.tasks);
  clearDropIndicators();
  resetDragState();
  renderApp(state);
}

function handleDragEnd() {
  clearDropIndicators();
  resetDragState();
}

function getDropPosition(listElement, clientY) {
  const taskCards = Array.from(listElement.querySelectorAll("[data-task-id]")).filter(
    (taskCard) => !taskCard.classList.contains("is-dragging"),
  );

  for (const [index, taskCard] of taskCards.entries()) {
    const { top, height } = taskCard.getBoundingClientRect();
    const midpoint = top + height / 2;

    if (clientY < midpoint) {
      return {
        index,
        taskCard,
        placement: "before",
      };
    }
  }

  return {
    index: taskCards.length,
    taskCard: taskCards[taskCards.length - 1] ?? null,
    placement: taskCards.length > 0 ? "after" : "inside",
  };
}

function applyDropIndicator(listElement, dropPosition) {
  clearDropIndicators();
  listElement.classList.add("is-drop-zone");

  if (!dropPosition.taskCard) {
    return;
  }

  dropPosition.taskCard.classList.add(
    dropPosition.placement === "before" ? "is-drop-before" : "is-drop-after",
  );
}

function clearDropIndicators() {
  getTaskListElement().classList.remove("is-drop-zone");

  for (const quadrantListElement of Object.values(getQuadrantListMap())) {
    quadrantListElement.classList.remove("is-drop-zone");
  }

  for (const dropMarkedElement of document.querySelectorAll(".is-drop-before, .is-drop-after")) {
    dropMarkedElement.classList.remove("is-drop-before", "is-drop-after");
  }
}

function clearPendingHandleTaskId() {
  dragState.pendingHandleTaskId = null;
}

function resetDragState() {
  dragState.sourceElement?.classList.remove("is-dragging");
  dragState.taskId = null;
  dragState.surface = null;
  dragState.sourceQuadrant = null;
  dragState.sourceElement = null;
  dragState.pendingHandleTaskId = null;
}

function createDragState() {
  return {
    taskId: null,
    surface: null,
    sourceQuadrant: null,
    sourceElement: null,
    pendingHandleTaskId: null,
  };
}

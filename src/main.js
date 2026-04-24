import {
  createInitialState,
  createTask,
  deleteTask,
  findTaskById,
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
  getFormValues,
  renderApp,
  renderFormMode,
  resetForm,
  setFormError,
  setFormValues,
} from "./ui.js";

const state = createInitialState(loadTasks());

bindTaskFormSubmit(handleTaskSubmit);
bindCancelEdit(resetFormMode);
bindTaskAction(handleTaskAction);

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
  console.log(action)
  console.log(taskId)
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

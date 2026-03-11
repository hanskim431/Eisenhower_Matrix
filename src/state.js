import { getQuadrant } from "./matrix.js";

export function createInitialState(tasks = []) {
  return {
    tasks,
    editingTaskId: null,
  };
}

export function findTaskById(tasks, taskId) {
  return tasks.find((task) => task.id === taskId) ?? null;
}

export function createTask({ id = createTaskId(), title, importance, urgency }) {
  const now = new Date().toISOString();

  return {
    id,
    title,
    importance,
    urgency,
    quadrant: getQuadrant(importance, urgency),
    completed: false,
    createdAt: now,
    updatedAt: now,
    editedAt: null,
  };
}

export function updateTask(state, taskId, formValues) {
  const task = findTaskById(state.tasks, taskId);

  if (!task) {
    return;
  }

  task.title = formValues.title;
  task.importance = formValues.importance;
  task.urgency = formValues.urgency;
  task.quadrant = getQuadrant(task.importance, task.urgency);
  task.updatedAt = new Date().toISOString();
  task.editedAt = task.updatedAt;
}

export function toggleTaskComplete(state, taskId) {
  const task = findTaskById(state.tasks, taskId);

  if (!task) {
    return;
  }

  task.completed = !task.completed;
  task.updatedAt = new Date().toISOString();
}

export function deleteTask(state, taskId) {
  state.tasks = state.tasks.filter((task) => task.id !== taskId);

  if (state.editingTaskId === taskId) {
    state.editingTaskId = null;
  }
}

function createTaskId() {
  return `task-${Date.now()}-${Math.random().toString(16).slice(2, 6)}`;
}

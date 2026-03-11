import { getQuadrant } from "./matrix.js";

export function createInitialState(tasks = []) {
  return {
    tasks: normalizeTaskIds(tasks),
    editingTaskId: null,
  };
}

export function findTaskById(tasks, taskId) {
  return tasks.find((task) => task.id === taskId) ?? null;
}

export function createTask({ id, title, importance, urgency }, existingTasks = []) {
  const now = new Date().toISOString();
  const nextId = id ?? createTaskId(existingTasks);

  return {
    id: nextId,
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

function normalizeTaskIds(tasks) {
  const usedIds = new Set();

  return tasks.map((task) => {
    const nextId = isValidTaskId(task.id) && !usedIds.has(task.id) ? task.id : createTaskIdFromSet(usedIds);

    usedIds.add(nextId);

    return {
      ...task,
      id: nextId,
    };
  });
}

function createTaskId(existingTasks) {
  const usedIds = new Set(existingTasks.map((task) => task.id));
  return createTaskIdFromSet(usedIds);
}

function createTaskIdFromSet(usedIds) {
  const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

  while (true) {
    let suffix = "";

    for (let index = 0; index < 4; index += 1) {
      const randomIndex = Math.floor(Math.random() * characters.length);
      suffix += characters[randomIndex];
    }

    const candidate = `ID-${suffix}`;

    if (!usedIds.has(candidate)) {
      return candidate;
    }
  }
}

function isValidTaskId(taskId) {
  return typeof taskId === "string" && /^ID-[A-Z0-9]{4}$/.test(taskId);
}

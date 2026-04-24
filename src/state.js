import { getQuadrant } from "./matrix.js";

const QUADRANT_INPUT_MAP = {
  DO_NOW: { importance: 1, urgency: 1 },
  SCHEDULE: { importance: 1, urgency: 0 },
  DELEGATE: { importance: 0, urgency: 1 },
  ELIMINATE: { importance: 0, urgency: 0 },
};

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

export function reorderTask(state, taskId, targetIndex) {
  const sourceIndex = state.tasks.findIndex((task) => task.id === taskId);

  if (sourceIndex < 0) {
    return;
  }

  const [task] = state.tasks.splice(sourceIndex, 1);
  const nextIndex = clampIndex(targetIndex, state.tasks.length);

  state.tasks.splice(nextIndex, 0, task);
  task.updatedAt = new Date().toISOString();
}

export function moveTaskToQuadrant(state, taskId, targetQuadrant, targetIndex) {
  const quadrantInput = QUADRANT_INPUT_MAP[targetQuadrant];

  if (!quadrantInput) {
    return;
  }

  const sourceIndex = state.tasks.findIndex((task) => task.id === taskId);

  if (sourceIndex < 0) {
    return;
  }

  const [task] = state.tasks.splice(sourceIndex, 1);

  task.importance = quadrantInput.importance;
  task.urgency = quadrantInput.urgency;
  task.quadrant = targetQuadrant;
  task.updatedAt = new Date().toISOString();

  const siblingTasks = state.tasks.filter((candidate) => candidate.quadrant === targetQuadrant);
  const nextIndex = clampIndex(targetIndex, siblingTasks.length);

  if (siblingTasks.length === 0) {
    state.tasks.push(task);
    return;
  }

  if (nextIndex === siblingTasks.length) {
    const lastSiblingId = siblingTasks[siblingTasks.length - 1].id;
    const lastSiblingIndex = state.tasks.findIndex((candidate) => candidate.id === lastSiblingId);
    state.tasks.splice(lastSiblingIndex + 1, 0, task);
    return;
  }

  const anchorTaskId = siblingTasks[nextIndex].id;
  const anchorIndex = state.tasks.findIndex((candidate) => candidate.id === anchorTaskId);
  state.tasks.splice(anchorIndex, 0, task);
}

function clampIndex(index, max) {
  return Math.max(0, Math.min(index, max));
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

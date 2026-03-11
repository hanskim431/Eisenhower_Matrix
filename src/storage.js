const STORAGE_KEY = "eisenhower.tasks.v1";
const STORAGE_VERSION = 1;

export function loadTasks() {
  const rawValue = window.localStorage.getItem(STORAGE_KEY);

  if (!rawValue) {
    return [];
  }

  try {
    const parsed = JSON.parse(rawValue);

    if (!isValidPayload(parsed)) {
      return [];
    }

    return parsed.tasks;
  } catch {
    return [];
  }
}

export function saveTasks(tasks) {
  const payload = {
    version: STORAGE_VERSION,
    tasks,
  };

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
}

function isValidPayload(payload) {
  if (!payload || payload.version !== STORAGE_VERSION || !Array.isArray(payload.tasks)) {
    return false;
  }

  return payload.tasks.every(isValidTask);
}

function isValidTask(task) {
  if (!task || typeof task !== "object") {
    return false;
  }

  return (
    typeof task.id === "string" &&
    typeof task.title === "string" &&
    Number.isInteger(task.importance) &&
    Number.isInteger(task.urgency) &&
    typeof task.quadrant === "string" &&
    typeof task.completed === "boolean" &&
    typeof task.createdAt === "string" &&
    typeof task.updatedAt === "string" &&
    (typeof task.editedAt === "string" || task.editedAt === null)
  );
}

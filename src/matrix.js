export const QUADRANT_LABELS = {
  DO_NOW: "지금 실행",
  SCHEDULE: "일정화",
  DELEGATE: "위임",
  ELIMINATE: "제거/보류",
};

export function getQuadrant(importance, urgency) {
  if (importance === 1 && urgency === 1) {
    return "DO_NOW";
  }

  if (importance === 1 && urgency === 0) {
    return "SCHEDULE";
  }

  if (importance === 0 && urgency === 1) {
    return "DELEGATE";
  }

  return "ELIMINATE";
}

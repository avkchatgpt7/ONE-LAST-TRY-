import type { Subject } from "./types";
import RAW from "./masterPlan.json";

// Built from the user's revised 17-day plan, beginning 14 December 2026 and ending 30 December 2026.
export const NEW_SUBJECTS: Subject[] = (RAW as unknown as Subject[]).map((subject) => ({
  ...subject,
  days: subject.days.map((day) => ({
    ...day,
    tasks: day.tasks.map((task, index) => ({
      ...task,
      id: task.id || `olt-${subject.id}-${String(index + 1).padStart(3, "0")}`,
      sourceRefs: task.sourceRefs?.length ? task.sourceRefs : (task.ref ? [task.ref] : []),
    })),
  })),
}));

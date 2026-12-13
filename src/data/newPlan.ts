import type { Subject } from "./types";
import RAW from "./masterPlan.json";

// Parsed directly from the user's 18-day plan, beginning 13 December 2026.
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

export type Kind = "theory" | "practical" | "lab" | "slide" | "exam" | "drill";
export interface Task {
  title: string;
  guide: string;
  kind: Kind;
  ref?: string;
  cluster?: string;
  // The original source entries remain available for transparent grouping
  // and for migration. Only the resulting Task is a checkable quest.
  id?: string;
  members?: { ref: string; title: string }[];
  sourceIds?: string[];
  sourceRefs?: string[];
}
export type Brief = [label: string, text: string];
export interface DayPlan { title: string; load: string; tasks: Task[]; brief?: Brief[]; recall?: string; replacesRecall?: boolean }
export interface Subject {
  id: string; name: string; code: string; tag: string; hue: string; days: DayPlan[];
  protocol?: Brief[]; handoff?: Brief[];
}
export const T = (title: string, guide: string, kind: Kind = "theory"): Task => ({ title, guide, kind });
export const Q = (ref: string, title: string, guide: string, kind: Kind = "theory", cluster?: string): Task => ({ ref, title, guide, kind, cluster });
export const D = (title: string, load: string, tasks: Task[], brief: Brief[] = [], recall = "", replacesRecall = false): DayPlan => ({ title, load, tasks, brief, recall, replacesRecall });
import { NEW_SUBJECTS } from "./newPlan";
export const neuro = NEW_SUBJECTS.find(s => s.id === "neuro")!;
export const anatomy = NEW_SUBJECTS.find(s => s.id === "anat")!;
export const micro = NEW_SUBJECTS.find(s => s.id === "micro")!;
export const bulgarian = NEW_SUBJECTS.find(s => s.id === "bg")!;
export const organs = NEW_SUBJECTS.find(s => s.id === "organs")!;
export const social = NEW_SUBJECTS.find(s => s.id === "social")!;
export const BUNDLES: Record<string, string[]> = {};

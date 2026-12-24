import type { MotionSlice, SliceCreator } from "@/types";

export const createMotionSlice: SliceCreator<MotionSlice> = (set) => ({
  isMotionPaused: false,
  toggleMotion: () => set(({ isMotionPaused }) => ({ isMotionPaused: !isMotionPaused }), false, "motion/toggle"),
});

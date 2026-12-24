import type { StateCreator } from "zustand";
import type { FormId } from "../enums";
import type { ContactSlice, RequestSlice, RequestState, WaitlistSlice } from "../interfaces";

export type QueryValue = string | number | boolean | null | undefined;
export type QueryParams = Record<string, QueryValue>;

/** [radius, wave height, number of waves, number of lines] */
export type RosetteBand = readonly [radius: number, height: number, waves: number, lines: number];

export type ButtonVariant = "primary" | "light" | "send";
export type ButtonSize = "regular" | "small";
export type SectionTone = "mist" | "white";

export type RequestMap = Partial<Record<FormId, RequestState>>;

/** The whole store. Add a slice here and in src/store/index.ts to extend it. */
export type AppStore = RequestSlice & ContactSlice & WaitlistSlice;

/** Creator for one slice, with access to the whole store through get(). */
export type SliceCreator<Slice> = StateCreator<AppStore, [["zustand/devtools", never]], [], Slice>;

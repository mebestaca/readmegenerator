import { create } from "zustand";
import {
  EMPTY_PROFILE,
  EXAMPLE_PROFILE,
  Profile,
  ProfileSchema,
  Highlights,
  Socials,
  StatsOptions,
} from "./schema";

export type FieldErrors = Partial<Record<string, string>>;

interface ProfileState {
  profile: Profile;
  errors: FieldErrors;
  lastChange: { field: string; kind: "add" | "remove" } | null;

  setField: <K extends keyof Profile>(key: K, value: Profile[K]) => void;
  setHighlight: (key: keyof Highlights, value: string) => void;
  setSocial: (key: keyof Socials, value: string) => void;
  setStatsOption: <K extends keyof StatsOptions>(key: K, value: StatsOptions[K]) => void;
  addSkill: (skill: string) => void;
  removeSkill: (skill: string) => void;
  loadExample: () => void;
  reset: () => void;
  validate: () => boolean;
}

function flattenZodErrors(error: import("zod").ZodError): FieldErrors {
  const out: FieldErrors = {};
  for (const issue of error.issues) {
    const path = issue.path.join(".");
    if (!out[path]) out[path] = issue.message;
  }
  return out;
}

export const useProfileStore = create<ProfileState>((set, get) => ({
  profile: EMPTY_PROFILE,
  errors: {},
  lastChange: null,

  setField: (key, value) =>
    set((state) => ({ profile: { ...state.profile, [key]: value } })),

  setHighlight: (key, value) =>
    set((state) => ({
      profile: { ...state.profile, highlights: { ...state.profile.highlights, [key]: value } },
      lastChange: { field: `highlight.${key}`, kind: value ? "add" : "remove" },
    })),

  setSocial: (key, value) =>
    set((state) => ({
      profile: { ...state.profile, socials: { ...state.profile.socials, [key]: value } },
      lastChange: { field: `social.${key}`, kind: value ? "add" : "remove" },
    })),

  setStatsOption: (key, value) =>
    set((state) => ({
      profile: { ...state.profile, stats: { ...state.profile.stats, [key]: value } },
      lastChange: { field: `stats.${key}`, kind: value ? "add" : "remove" },
    })),

  addSkill: (skill) =>
    set((state) => {
      if (state.profile.skills.includes(skill)) return state;
      return {
        profile: { ...state.profile, skills: [...state.profile.skills, skill] },
        lastChange: { field: "skills", kind: "add" },
      };
    }),

  removeSkill: (skill) =>
    set((state) => ({
      profile: { ...state.profile, skills: state.profile.skills.filter((s) => s !== skill) },
      lastChange: { field: "skills", kind: "remove" },
    })),

  loadExample: () => set({ profile: EXAMPLE_PROFILE, errors: {} }),

  reset: () => set({ profile: EMPTY_PROFILE, errors: {} }),

  validate: () => {
    const result = ProfileSchema.safeParse(get().profile);
    if (!result.success) {
      set({ errors: flattenZodErrors(result.error) });
      return false;
    }
    set({ errors: {} });
    return true;
  },
}));

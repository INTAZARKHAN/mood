import { create } from "zustand";

export type Mood = "happy" | "focus" | "calm" | "low";

interface MoodState {
  mood: Mood;
  hydrated: boolean;
  setMood: (m: Mood) => void;
  hydrateMood: () => void;
}

export const useMoodStore = create<MoodState>((set) => ({
  mood: "calm",
  hydrated: false,

  setMood: (mood) => {
    if (typeof window !== "undefined") {
      localStorage.setItem("mood", mood);
    }
    set({ mood });
  },

  hydrateMood: () => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("mood") as Mood;

      set({
        mood: saved || "calm",
        hydrated: true,
      });
    }
  },
}));
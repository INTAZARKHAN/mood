"use client";

import { useEffect } from "react";
import { useMoodStore, Mood } from "@/lib/moodStore";

const moods: Mood[] = ["happy", "focus", "calm", "low"];

export default function MoodSelector() {
  const mood = useMoodStore((s) => s.mood);
  const setMood = useMoodStore((s) => s.setMood);

  // 🔥 Load saved mood ONCE
  useEffect(() => {
    const saved = localStorage.getItem("mood") as Mood;

    if (saved) {
      setMood(saved);
    }
  }, [setMood]);

  return (
    <div className="flex gap-2 p-4">
      {moods.map((m) => (
        <button
          key={m}
          onClick={() => setMood(m)}
          className={`px-3 py-1 rounded transition ${
            mood === m
              ? "bg-white text-black"
              : "bg-white/20 text-white"
          }`}
        >
          {m}
        </button>
      ))}
    </div>
  );
}
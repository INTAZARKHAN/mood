"use client";

import { useEffect } from "react";
import { useMoodStore, Mood } from "@/lib/moodStore";

export default function MoodHydrator() {
  const setMood = useMoodStore((s) => s.setMood);

  useEffect(() => {
    const savedMood = localStorage.getItem("mood") as Mood;

    if (savedMood) {
      setMood(savedMood);
    }
  }, [setMood]);

  return null;
}
"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useMoodStore } from "@/lib/moodStore";

export default function EmotionCursor() {
  const mood = useMoodStore((s: { mood: string }) => s.mood);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const move = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  const emojis: any = {
    happy: "✨",
    focus: "●",
    calm: "🫧",
    low: "🌙",
  };

  return (
    <motion.div
      className="fixed pointer-events-none text-2xl"
      animate={{ x: pos.x + 10, y: pos.y + 10 }}
      transition={{ type: "spring", stiffness: 500, damping: 30 }}
    >
      {emojis[mood]}
    </motion.div>
  );
}
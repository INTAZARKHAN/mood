"use client";

import { motion } from "framer-motion";
import { useMoodStore } from "@/lib/moodStore";

const moodGradients: Record<string, string> = {
  happy: "from-pink-400 via-yellow-300 to-orange-400",
  focus: "from-gray-900 via-black to-gray-800",
  calm: "from-blue-300 via-cyan-200 to-purple-300",
  low: "from-gray-800 via-blue-900 to-black",
};

export default function AnimatedBackground() {
  const mood = useMoodStore((s: { mood: string }) => s.mood);

  return (
    <motion.div
      className={`fixed inset-0 -z-10 bg-gradient-to-r ${moodGradients[mood]}`}
      animate={{ opacity: [0.7, 1, 0.7] }}
      transition={{ duration: 6, repeat: Infinity }}
    />
  );
}
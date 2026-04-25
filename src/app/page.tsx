"use client";

import AnimatedBackground from "@/components/AnimatedBackground";
import EmotionCursor from "@/components/EmotionCursor";
import MoodSelector from "@/components/MoodSelector";
import MoodHydrator from "@/components/MoodHydrator";

export default function Page() {
  return (
    <main className="min-h-screen text-white p-6">
      <AnimatedBackground />
      <EmotionCursor />

      <h1 className="text-3xl font-bold mb-4">
        🎧 MoodSpace AI Dashboard
      </h1>

      <MoodSelector />

      <div className="mt-6 grid gap-4">
        
      </div>
      <MoodHydrator />
    </main>
  );
}
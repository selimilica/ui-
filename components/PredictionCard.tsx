"use client";

import { useEffect, useState } from "react";
import type { Prediction } from "@/lib/types";
import { MOOD_MAP } from "@/lib/data";

const COLORS = {
  calm: "#4ADE80",
  happy: "#FACC15",
  stressed: "#FB923C",
  angry: "#F87171",
};

interface Props {
  prediction: Prediction;
}

export default function PredictionCard({ prediction }: Props) {
  const [secondsLeft, setSecondsLeft] = useState(prediction.minutesUntil * 60);
  const mood = MOOD_MAP[prediction.moodId];
  const color = COLORS[prediction.moodId];
  const pct = Math.round(prediction.probability * 100);

  useEffect(() => {
    const t = setInterval(() => {
      setSecondsLeft((s) => Math.max(0, s - 1));
    }, 1000);
    return () => clearInterval(t);
  }, []);

  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;
  const timeStr =
    secondsLeft > 60
      ? `${mins}m ${String(secs).padStart(2, "0")}s`
      : `${secondsLeft}s`;

  return (
    <div
      className="rounded-3xl p-5 mx-4"
      style={{
        background: "linear-gradient(145deg, #131929, #0F1828)",
        border: `1px solid ${color}30`,
        boxShadow: `0 0 24px ${color}10`,
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <p
          className="text-xs font-bold uppercase tracking-widest"
          style={{ color: "#4B6080" }}
        >
          Next Predicted State
        </p>
        <span
          className="text-[10px] px-2 py-0.5 rounded-full font-semibold"
          style={{ background: "#818CF818", color: "#818CF8" }}
        >
          Markov Chain
        </span>
      </div>

      {/* Mood + probability */}
      <div className="flex items-center gap-4 mb-4">
        <div
          className="w-16 h-16 flex items-center justify-center rounded-2xl text-4xl flex-shrink-0"
          style={{ background: `${color}18`, border: `1px solid ${color}30` }}
        >
          {mood.emoji}
        </div>
        <div className="flex-1">
          <p className="text-2xl font-bold leading-tight" style={{ color }}>
            {mood.label}
          </p>
          <p className="text-xs mt-0.5" style={{ color: "#4B6080" }}>
            {prediction.transitionCount.toLocaleString()} transitions analyzed
          </p>
        </div>
        <div className="text-right flex-shrink-0">
          <p className="text-3xl font-black text-white">{pct}%</p>
          <p className="text-xs" style={{ color: "#4B6080" }}>
            probability
          </p>
        </div>
      </div>

      {/* Probability bar */}
      <div className="mb-4">
        <div
          className="h-2 rounded-full overflow-hidden"
          style={{ background: "#1A2740" }}
        >
          <div
            className="h-full rounded-full"
            style={{
              width: `${pct}%`,
              background: `linear-gradient(90deg, ${color}66, ${color})`,
              boxShadow: `0 0 10px ${color}66`,
              transition: "width 1s ease",
            }}
          />
        </div>
      </div>

      {/* Countdown */}
      <div
        className="flex items-center justify-between rounded-2xl px-4 py-3"
        style={{ background: "#0B0F1A" }}
      >
        <div className="flex items-center gap-2">
          <div
            className="w-2 h-2 rounded-full animate-pulse"
            style={{ background: color }}
          />
          <span className="text-xs" style={{ color: "#4B6080" }}>
            Estimated time to change
          </span>
        </div>
        <span
          className="text-sm font-black font-mono"
          style={{ color, letterSpacing: "0.05em" }}
        >
          ~{timeStr}
        </span>
      </div>
    </div>
  );
}

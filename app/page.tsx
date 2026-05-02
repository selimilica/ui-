"use client";

import { useState } from "react";
import Link from "next/link";
import { Bell, Settings, ChevronRight, X, AlertTriangle, Brain } from "lucide-react";
import MoodMeter from "@/components/MoodMeter";
import PredictionCard from "@/components/PredictionCard";
import StateTimeline from "@/components/StateTimeline";
import {
  MOCK_HISTORY,
  MOCK_PREDICTION,
  CURRENT_ENTRY,
  MOOD_MAP,
  SESSION_STATS,
  MOODS,
} from "@/lib/data";

const COLORS = {
  calm: "#4ADE80",
  happy: "#FACC15",
  stressed: "#FB923C",
  angry: "#F87171",
};

export default function Dashboard() {
  const [showBanner, setShowBanner] = useState(true);
  const currentMood = MOOD_MAP[CURRENT_ENTRY.moodId];
  const currentColor = COLORS[CURRENT_ENTRY.moodId];

  return (
    <div className="min-h-screen pb-10 overflow-y-auto" style={{ background: "#0B0F1A" }}>
      {/* Top bar */}
      <div className="px-5 pt-12 pb-4 flex items-center justify-between">
        <div>
          <p className="text-xs font-medium" style={{ color: "#4B6080" }}>
            Good Morning
          </p>
          <h1 className="text-xl font-black text-white tracking-tight">
            Emma&apos;s State
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <button
            className="relative w-9 h-9 flex items-center justify-center rounded-xl"
            style={{ background: "#131929", border: "1px solid #1A2740" }}
          >
            <Bell size={16} style={{ color: "#4B6080" }} />
            {showBanner && (
              <span
                className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full"
                style={{ background: "#F87171" }}
              />
            )}
          </button>
          <button
            className="w-9 h-9 flex items-center justify-center rounded-xl"
            style={{ background: "#131929", border: "1px solid #1A2740" }}
          >
            <Settings size={16} style={{ color: "#4B6080" }} />
          </button>
        </div>
      </div>

      {/* Notification banner */}
      {showBanner && (
        <div className="px-4 mb-4">
          <Link href="/label">
            <div
              className="rounded-2xl p-3.5 flex items-center gap-3"
              style={{
                background: "linear-gradient(135deg, #FB923C12, #F8717112)",
                border: "1px solid #FB923C40",
              }}
            >
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: "#FB923C18" }}
              >
                <AlertTriangle size={16} style={{ color: "#FB923C" }} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-white">State change detected</p>
                <p className="text-xs" style={{ color: "#4B6080" }}>
                  Cluster 4 active · Tap to label now
                </p>
              </div>
              <div className="flex items-center gap-0.5">
                <span className="text-xs font-bold" style={{ color: "#FB923C" }}>
                  Label
                </span>
                <ChevronRight size={14} style={{ color: "#FB923C" }} />
              </div>
              <button
                className="p-1 ml-1"
                style={{ color: "#2D4060" }}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setShowBanner(false);
                }}
              >
                <X size={14} />
              </button>
            </div>
          </Link>
        </div>
      )}

      {/* Current state card */}
      <div
        className="mx-4 rounded-3xl p-5 mb-4"
        style={{
          background: "linear-gradient(160deg, #131929, #0F1828)",
          border: "1px solid #1A2740",
        }}
      >
        <div className="flex items-start justify-between mb-1">
          <div>
            <p
              className="text-xs font-bold uppercase tracking-widest"
              style={{ color: "#4B6080" }}
            >
              Current State
            </p>
            <div className="flex items-center gap-2 mt-1.5">
              <span className="text-3xl leading-none">{currentMood.emoji}</span>
              <span className="text-2xl font-black" style={{ color: currentColor }}>
                {currentMood.label}
              </span>
            </div>
          </div>
          <div className="rounded-xl px-3 py-1.5 text-right" style={{ background: "#0B0F1A" }}>
            <p className="text-xs" style={{ color: "#4B6080" }}>Session</p>
            <p className="text-sm font-bold text-white">47 min</p>
          </div>
        </div>

        <MoodMeter
          intensity={CURRENT_ENTRY.intensity}
          moodId={CURRENT_ENTRY.moodId}
          clusterId={CURRENT_ENTRY.clusterId}
          subMoodLabel={CURRENT_ENTRY.subMoodLabel}
        />
      </div>

      {/* Prediction card */}
      <PredictionCard prediction={MOCK_PREDICTION} />

      {/* Session breakdown */}
      <div
        className="mx-4 mt-4 rounded-3xl p-5"
        style={{ background: "#131929", border: "1px solid #1A2740" }}
      >
        <p
          className="text-xs font-bold uppercase tracking-widest mb-4"
          style={{ color: "#4B6080" }}
        >
          Session Breakdown
        </p>
        <div className="space-y-3">
          {MOODS.map((mood) => {
            const pct = SESSION_STATS[mood.id];
            const color = COLORS[mood.id];
            return (
              <div key={mood.id} className="flex items-center gap-3">
                <span className="text-lg w-7 text-center leading-none">{mood.emoji}</span>
                <span className="text-xs font-medium w-14 flex-shrink-0" style={{ color: "#4B6080" }}>
                  {mood.label}
                </span>
                <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ background: "#0B0F1A" }}>
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${pct}%`,
                      background: color,
                      boxShadow: `0 0 6px ${color}55`,
                    }}
                  />
                </div>
                <span className="text-xs font-bold w-8 text-right" style={{ color }}>
                  {pct}%
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Timeline */}
      <div
        className="mx-4 mt-4 rounded-3xl p-5"
        style={{ background: "#131929", border: "1px solid #1A2740" }}
      >
        <StateTimeline entries={MOCK_HISTORY} />
      </div>

      {/* Markov info banner */}
      <div
        className="mx-4 mt-4 rounded-2xl p-4 flex items-center gap-3"
        style={{ background: "#818CF808", border: "1px solid #818CF820" }}
      >
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ background: "#818CF815" }}
        >
          <Brain size={18} style={{ color: "#818CF8" }} />
        </div>
        <div>
          <p className="text-xs font-bold" style={{ color: "#818CF8" }}>
            Markov Chain Active
          </p>
          <p className="text-[11px] mt-0.5" style={{ color: "#4B6080" }}>
            847 transitions · 8 clusters · Learning continuously
          </p>
        </div>
        <div
          className="ml-auto w-2 h-2 rounded-full animate-pulse flex-shrink-0"
          style={{ background: "#818CF8" }}
        />
      </div>
    </div>
  );
}

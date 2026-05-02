"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Brain } from "lucide-react";
import { MOODS } from "@/lib/data";
import type { MoodId } from "@/lib/types";

type Step = "main" | "sub" | "done";

const COLORS: Record<MoodId, string> = {
  calm: "#4ADE80",
  happy: "#FACC15",
  stressed: "#FB923C",
  angry: "#F87171",
};

export default function LabelPage() {
  const router = useRouter();
  const [step, setStep] = useState<Step>("main");
  const [selectedMood, setSelectedMood] = useState<MoodId | null>(null);
  const [selectedSubId, setSelectedSubId] = useState<string | null>(null);

  const mood = selectedMood ? MOODS.find((m) => m.id === selectedMood) : null;
  const color = selectedMood ? COLORS[selectedMood] : "#818CF8";
  const selectedSub = mood?.subMoods.find((s) => s.id === selectedSubId);

  function handleMoodSelect(id: MoodId) {
    setSelectedMood(id);
    setStep("sub");
  }

  function handleSubSelect(id: string) {
    setSelectedSubId(id);
    setStep("done");
  }

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "#0B0F1A" }}>
      {/* Header */}
      <div className="px-5 pt-12 pb-2 flex items-center gap-3">
        {step !== "done" ? (
          <button
            onClick={() => (step === "sub" ? setStep("main") : router.back())}
            className="w-9 h-9 flex items-center justify-center rounded-xl flex-shrink-0"
            style={{ background: "#131929", border: "1px solid #1A2740" }}
          >
            <ArrowLeft size={16} style={{ color: "#4B6080" }} />
          </button>
        ) : (
          <div className="w-9" />
        )}
        <div>
          <p className="text-xs font-medium" style={{ color: "#4B6080" }}>
            {step === "main" && "Step 1 of 2"}
            {step === "sub" && "Step 2 of 2"}
            {step === "done" && "Complete"}
          </p>
          <h1 className="text-lg font-black text-white">
            {step === "main" && "How is Emma feeling?"}
            {step === "sub" && "Be more specific"}
            {step === "done" && "State Labeled!"}
          </h1>
        </div>
      </div>

      {/* Progress bars */}
      {step !== "done" && (
        <div className="flex gap-1.5 px-5 mt-3 mb-4">
          <div
            className="h-1 rounded-full flex-1 transition-all duration-500"
            style={{
              background: step === "main" || step === "sub" ? color : "#1A2740",
            }}
          />
          <div
            className="h-1 rounded-full flex-1 transition-all duration-500"
            style={{ background: step === "sub" ? color : "#1A2740" }}
          />
        </div>
      )}

      {/* Context chip */}
      {step !== "done" && (
        <div className="px-5 mb-5">
          <div
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full"
            style={{ background: "#131929", border: "1px solid #1A2740" }}
          >
            <div
              className="w-1.5 h-1.5 rounded-full animate-pulse"
              style={{ background: "#FB923C" }}
            />
            <span className="text-xs font-medium" style={{ color: "#4B6080" }}>
              Cluster 4 · Detected 3 min ago
            </span>
          </div>
        </div>
      )}

      {/* STEP 1 — main mood grid */}
      {step === "main" && (
        <div className="px-4 grid grid-cols-2 gap-3 flex-1">
          {MOODS.map((m) => (
            <button
              key={m.id}
              onClick={() => handleMoodSelect(m.id)}
              className="rounded-3xl p-6 flex flex-col items-center gap-3"
              style={{
                background: `linear-gradient(160deg, ${COLORS[m.id]}18, ${COLORS[m.id]}08)`,
                border: `1px solid ${COLORS[m.id]}40`,
              }}
            >
              <span className="text-5xl leading-none">{m.emoji}</span>
              <span className="text-base font-bold" style={{ color: COLORS[m.id] }}>
                {m.label}
              </span>
            </button>
          ))}
        </div>
      )}

      {/* STEP 2 — sub moods */}
      {step === "sub" && mood && (
        <div className="px-4 flex flex-col gap-3">
          {/* Selected mood reminder */}
          <div
            className="rounded-2xl p-3.5 flex items-center gap-3 mb-1"
            style={{ background: `${color}14`, border: `1px solid ${color}30` }}
          >
            <span className="text-3xl leading-none">{mood.emoji}</span>
            <div>
              <p className="text-sm font-bold" style={{ color }}>
                {mood.label}
              </p>
              <p className="text-xs" style={{ color: "#4B6080" }}>
                Select what describes it best
              </p>
            </div>
          </div>

          {mood.subMoods.map((sub) => (
            <button
              key={sub.id}
              onClick={() => handleSubSelect(sub.id)}
              className="rounded-2xl p-4 flex items-center gap-4"
              style={{ background: "#131929", border: "1px solid #1A2740" }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
                style={{ background: `${color}14` }}
              >
                {sub.emoji}
              </div>
              <span className="text-base font-semibold text-white">{sub.label}</span>
              <div className="ml-auto">
                <ArrowRight size={16} style={{ color: "#2D4060" }} />
              </div>
            </button>
          ))}
        </div>
      )}

      {/* STEP 3 — confirmation */}
      {step === "done" && mood && (
        <div className="flex-1 flex flex-col items-center justify-center px-6 text-center gap-6">
          {/* Check icon */}
          <div
            className="w-24 h-24 rounded-full flex items-center justify-center"
            style={{
              background: `${color}18`,
              border: `2px solid ${color}55`,
              boxShadow: `0 0 30px ${color}30`,
            }}
          >
            <CheckCircle2 size={44} style={{ color }} />
          </div>

          {/* Message */}
          <div>
            <h2 className="text-2xl font-black text-white mb-2">Thank you!</h2>
            <p className="text-sm leading-relaxed" style={{ color: "#4B6080" }}>
              Emma&apos;s state has been labeled as{" "}
              <span className="font-bold" style={{ color }}>
                {mood.label}
              </span>
              {selectedSub && (
                <>
                  {" "}—{" "}
                  <span className="font-semibold text-white">{selectedSub.label}</span>
                </>
              )}
              .
            </p>
            <p className="text-sm mt-2 leading-relaxed" style={{ color: "#4B6080" }}>
              This data trains the Markov Chain to predict future state transitions more accurately.
            </p>
          </div>

          {/* Model update card */}
          <div
            className="w-full rounded-2xl p-4 text-left"
            style={{ background: "#818CF810", border: "1px solid #818CF825" }}
          >
            <div className="flex items-center gap-2 mb-1.5">
              <Brain size={14} style={{ color: "#818CF8" }} />
              <p className="text-xs font-bold" style={{ color: "#818CF8" }}>
                Model Updated
              </p>
            </div>
            <p className="text-xs leading-relaxed" style={{ color: "#4B6080" }}>
              Cluster 4 → {mood.label} transition recorded.{"\n"}
              Prediction accuracy is improving.
            </p>
          </div>

          {/* Back button */}
          <button
            onClick={() => router.push("/")}
            className="w-full py-4 rounded-2xl font-black text-base"
            style={{
              background: color,
              color: "#0B0F1A",
              boxShadow: `0 0 20px ${color}44`,
            }}
          >
            Back to Dashboard
          </button>
        </div>
      )}
    </div>
  );
}

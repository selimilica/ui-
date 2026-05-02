"use client";

import type { MoodId } from "@/lib/types";

const COLORS: Record<MoodId, string> = {
  calm: "#4ADE80",
  happy: "#FACC15",
  stressed: "#FB923C",
  angry: "#F87171",
};

interface Props {
  intensity: number;
  moodId: MoodId;
  clusterId: number;
  subMoodLabel: string | null;
}

export default function MoodMeter({ intensity, moodId, clusterId, subMoodLabel }: Props) {
  const color = COLORS[moodId];
  const pct = Math.round(intensity * 100);

  return (
    <div className="flex flex-col items-center">
      <svg width="270" height="148" viewBox="0 0 270 148" style={{ overflow: "visible" }}>
        {/* Outer glow */}
        <path
          d="M 25,135 A 110,110 0 0,1 245,135"
          fill="none"
          stroke={color}
          strokeWidth="1"
          strokeOpacity="0.2"
        />
        {/* Background track */}
        <path
          d="M 25,135 A 110,110 0 0,1 245,135"
          fill="none"
          stroke="#1A2740"
          strokeWidth="16"
          strokeLinecap="round"
        />
        {/* Filled arc */}
        <path
          d="M 25,135 A 110,110 0 0,1 245,135"
          fill="none"
          stroke={color}
          strokeWidth="16"
          strokeLinecap="round"
          pathLength="100"
          strokeDasharray="100"
          strokeDashoffset={100 - pct}
          style={{
            transition: "stroke-dashoffset 1.4s cubic-bezier(0.4,0,0.2,1), stroke 0.6s ease",
            filter: `drop-shadow(0 0 8px ${color}88)`,
          }}
        />
        {/* Scale ticks */}
        {[0, 25, 50, 75, 100].map((val) => {
          const angle = Math.PI - (val / 100) * Math.PI;
          const r = 110;
          const cx = 135;
          const cy = 135;
          const x = cx + r * Math.cos(angle);
          const y = cy - r * Math.sin(angle);
          return (
            <circle
              key={val}
              cx={x}
              cy={y}
              r="2.5"
              fill={val <= pct ? color : "#1E2D4A"}
              style={{ transition: "fill 0.5s ease" }}
            />
          );
        })}
        {/* Percentage label */}
        <text
          x="135"
          y="112"
          textAnchor="middle"
          fill={color}
          fontSize="40"
          fontWeight="800"
          style={{
            fontFamily: "inherit",
            filter: `drop-shadow(0 0 10px ${color}55)`,
          }}
        >
          {pct}%
        </text>
        <text
          x="135"
          y="130"
          textAnchor="middle"
          fill="#4B6080"
          fontSize="12"
          fontWeight="400"
        >
          stress intensity
        </text>
        {/* Low / High labels */}
        <text x="25" y="148" textAnchor="middle" fill="#2D4060" fontSize="10">
          Low
        </text>
        <text x="245" y="148" textAnchor="middle" fill="#2D4060" fontSize="10">
          High
        </text>
      </svg>

      {/* Cluster badge */}
      <div className="flex items-center gap-2 mt-1">
        <span
          className="text-xs px-3 py-1 rounded-full font-semibold"
          style={{
            background: `${color}18`,
            color: color,
            border: `1px solid ${color}40`,
          }}
        >
          Cluster {clusterId}
        </span>
        {subMoodLabel && (
          <span className="text-xs" style={{ color: "#4B6080" }}>
            · {subMoodLabel}
          </span>
        )}
        {!subMoodLabel && (
          <span className="text-xs" style={{ color: "#4B6080" }}>
            · unlabeled
          </span>
        )}
      </div>
    </div>
  );
}

import type { StateEntry } from "@/lib/types";
import { MOOD_MAP } from "@/lib/data";

const COLORS = {
  calm: "#4ADE80",
  happy: "#FACC15",
  stressed: "#FB923C",
  angry: "#F87171",
};

function fmtTime(d: Date) {
  return d.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

export default function StateTimeline({ entries }: { entries: StateEntry[] }) {
  return (
    <div>
      <p
        className="text-xs font-bold uppercase tracking-widest mb-4"
        style={{ color: "#4B6080" }}
      >
        Today's Journey
      </p>
      <div className="overflow-x-auto pb-1">
        <div className="flex items-end gap-0 min-w-max">
          {entries.map((entry, i) => {
            const mood = MOOD_MAP[entry.moodId];
            const color = COLORS[entry.moodId];
            const isLast = i === entries.length - 1;

            return (
              <div key={entry.id} className="flex items-center">
                <div className="flex flex-col items-center gap-1.5">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center text-xl"
                    style={{
                      background: isLast ? `${color}28` : `${color}12`,
                      border: isLast
                        ? `1.5px solid ${color}`
                        : `1px solid ${color}38`,
                      boxShadow: isLast ? `0 0 12px ${color}44` : "none",
                    }}
                  >
                    {mood.emoji}
                  </div>
                  <span
                    className="text-[9px] font-mono"
                    style={{ color: "#2D4060" }}
                  >
                    {fmtTime(entry.timestamp)}
                  </span>
                </div>
                {/* Connector */}
                {!isLast && (
                  <div
                    className="w-4 h-px flex-shrink-0 mx-0.5 mb-5"
                    style={{ background: "#1A2740" }}
                  />
                )}
              </div>
            );
          })}

          {/* Future placeholder */}
          <div className="flex items-center">
            <div
              className="w-4 h-px flex-shrink-0 mx-0.5 mb-5"
              style={{ background: "#1A2740" }}
            />
            <div className="flex flex-col items-center gap-1.5">
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center"
                style={{ border: "1.5px dashed #1A2740" }}
              >
                <span className="text-sm font-bold" style={{ color: "#F87171" }}>
                  ?
                </span>
              </div>
              <span className="text-[9px] font-mono" style={{ color: "#2D4060" }}>
                ~soon
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import type { Mood, MoodId, StateEntry, Prediction } from "./types";

export const MOODS: Mood[] = [
  {
    id: "calm",
    label: "Calm",
    emoji: "😌",
    color: "#4ADE80",
    dimColor: "#4ADE8022",
    subMoods: [
      { id: "relaxed", label: "Relaxed", emoji: "😊" },
      { id: "focused", label: "Focused", emoji: "🎯" },
      { id: "content", label: "Content", emoji: "🙂" },
      { id: "sleepy", label: "Sleepy", emoji: "😴" },
    ],
  },
  {
    id: "happy",
    label: "Happy",
    emoji: "😄",
    color: "#FACC15",
    dimColor: "#FACC1522",
    subMoods: [
      { id: "joyful", label: "Joyful", emoji: "🌟" },
      { id: "excited", label: "Excited", emoji: "🎉" },
      { id: "playful", label: "Playful", emoji: "🎈" },
      { id: "engaged", label: "Engaged", emoji: "🤩" },
    ],
  },
  {
    id: "stressed",
    label: "Stressed",
    emoji: "😰",
    color: "#FB923C",
    dimColor: "#FB923C22",
    subMoods: [
      { id: "anxious", label: "Anxious", emoji: "😟" },
      { id: "overwhelmed", label: "Overwhelmed", emoji: "😵" },
      { id: "frustrated", label: "Frustrated", emoji: "😤" },
      { id: "restless", label: "Restless", emoji: "🏃" },
    ],
  },
  {
    id: "angry",
    label: "Angry",
    emoji: "😡",
    color: "#F87171",
    dimColor: "#F8717122",
    subMoods: [
      { id: "irritated", label: "Irritated", emoji: "😒" },
      { id: "upset", label: "Upset", emoji: "😭" },
      { id: "agitated", label: "Agitated", emoji: "🌋" },
      { id: "meltdown", label: "Meltdown", emoji: "🔥" },
    ],
  },
];

export const MOOD_MAP: Record<MoodId, Mood> = Object.fromEntries(
  MOODS.map((m) => [m.id, m])
) as Record<MoodId, Mood>;

export const MOCK_HISTORY: StateEntry[] = [
  {
    id: "1",
    clusterId: 1,
    moodId: "calm",
    subMoodLabel: "Relaxed",
    timestamp: new Date(Date.now() - 42 * 60000),
    intensity: 0.22,
  },
  {
    id: "2",
    clusterId: 2,
    moodId: "calm",
    subMoodLabel: "Focused",
    timestamp: new Date(Date.now() - 34 * 60000),
    intensity: 0.31,
  },
  {
    id: "3",
    clusterId: 3,
    moodId: "happy",
    subMoodLabel: "Playful",
    timestamp: new Date(Date.now() - 26 * 60000),
    intensity: 0.58,
  },
  {
    id: "4",
    clusterId: 3,
    moodId: "happy",
    subMoodLabel: "Excited",
    timestamp: new Date(Date.now() - 19 * 60000),
    intensity: 0.72,
  },
  {
    id: "5",
    clusterId: 5,
    moodId: "calm",
    subMoodLabel: "Content",
    timestamp: new Date(Date.now() - 13 * 60000),
    intensity: 0.28,
  },
  {
    id: "6",
    clusterId: 4,
    moodId: "stressed",
    subMoodLabel: "Restless",
    timestamp: new Date(Date.now() - 8 * 60000),
    intensity: 0.54,
  },
  {
    id: "7",
    clusterId: 4,
    moodId: "stressed",
    subMoodLabel: null,
    timestamp: new Date(Date.now() - 2 * 60000),
    intensity: 0.68,
  },
];

export const CURRENT_ENTRY = MOCK_HISTORY[MOCK_HISTORY.length - 1];

export const MOCK_PREDICTION: Prediction = {
  moodId: "angry",
  probability: 0.75,
  minutesUntil: 4,
  transitionCount: 847,
};

export const SESSION_STATS: Record<MoodId, number> = {
  calm: 42,
  happy: 28,
  stressed: 22,
  angry: 8,
};

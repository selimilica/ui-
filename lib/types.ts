export type MoodId = "calm" | "happy" | "stressed" | "angry";

export interface SubMood {
  id: string;
  label: string;
  emoji: string;
}

export interface Mood {
  id: MoodId;
  label: string;
  emoji: string;
  color: string;
  dimColor: string;
  subMoods: SubMood[];
}

export interface StateEntry {
  id: string;
  clusterId: number;
  moodId: MoodId;
  subMoodLabel: string | null;
  timestamp: Date;
  intensity: number;
}

export interface Prediction {
  moodId: MoodId;
  probability: number;
  minutesUntil: number;
  transitionCount: number;
}

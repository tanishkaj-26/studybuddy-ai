import type { Timestamp } from "firebase/firestore";

export interface Checkin {
  id: string;
  date: Timestamp;
  stressLevel: number;
  progress: string;
}

export interface StudyPlan {
  id: string;
  courseName: string;
  examDate: Timestamp;
  learningPreferences: string;
  topics: string;
  plan: string;
  createdAt: Timestamp;
}

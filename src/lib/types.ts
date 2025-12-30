import type { Timestamp } from "firebase/firestore";

export interface DailyCheckIn {
  id: string;
  date: Timestamp;
  stressLevel: number;
  academicProgress: string;
}

export interface StudyPlan {
  id: string;
  name: string;
  description: string;
  startDate: Timestamp;
  endDate: Timestamp;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

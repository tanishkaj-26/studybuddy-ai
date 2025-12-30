"use client";

import {
  collection,
  addDoc,
  serverTimestamp,
  query,
  where,
  getDocs,
  orderBy,
  Timestamp,
} from "firebase/firestore";
import { db } from "./client";
import type { StudyPlan, Checkin } from "@/lib/types";

// Add a new check-in document for a user
export const addCheckin = async (
  userId: string,
  data: { stressLevel: number; progress: string }
) => {
  try {
    const checkinRef = collection(db, "users", userId, "checkins");
    await addDoc(checkinRef, {
      ...data,
      date: serverTimestamp(),
    });
  } catch (error) {
    console.error("Error adding check-in: ", error);
    throw new Error("Could not save your check-in.");
  }
};

// Get all check-ins for a user
export const getCheckins = async (userId: string): Promise<Checkin[]> => {
  try {
    const checkinsRef = collection(db, "users", userId, "checkins");
    const q = query(checkinsRef, orderBy("date", "desc"));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(
      (doc) => ({ id: doc.id, ...doc.data() } as Checkin)
    );
  } catch (error) {
    console.error("Error getting check-ins: ", error);
    throw new Error("Could not retrieve check-ins.");
  }
};

// Add a new study plan for a user
export const addStudyPlan = async (
  userId: string,
  planData: Omit<StudyPlan, "id" | "createdAt">
) => {
  try {
    const planRef = collection(db, "users", userId, "studyPlans");
    await addDoc(planRef, {
      ...planData,
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    console.error("Error adding study plan: ", error);
    throw new Error("Could not save your study plan.");
  }
};

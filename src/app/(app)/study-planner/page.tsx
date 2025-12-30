import { StudyPlanGenerator } from "@/components/planner/study-plan-generator";

export const metadata = {
    title: "Study Planner - StudyBuddy AI",
};

export default function StudyPlannerPage() {
  return (
    <div className="container mx-auto max-w-4xl p-4 md:p-8 pt-6">
      <div className="flex flex-col items-start justify-between space-y-2 mb-8">
        <h1 className="text-3xl font-bold tracking-tight">
          Personalized Study Planner
        </h1>
        <p className="text-muted-foreground">
          Let our AI create the perfect study schedule for you. Just fill out
          the details below.
        </p>
      </div>
      <StudyPlanGenerator />
    </div>
  );
}

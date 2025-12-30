import { DailyCheckin } from "@/components/dashboard/daily-checkin";
import { ProgressChart } from "@/components/dashboard/progress-chart";
import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";

export const metadata = {
  title: "Dashboard - StudyBuddy AI",
};

function ChartSkeleton() {
    return <Skeleton className="h-[350px] w-full" />;
}

export default function DashboardPage() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
      </div>
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-7">
        <div className="lg:col-span-4">
            <Suspense fallback={<ChartSkeleton />}>
                <ProgressChart />
            </Suspense>
        </div>
        <div className="lg:col-span-3">
          <DailyCheckin />
        </div>
      </div>
    </div>
  );
}

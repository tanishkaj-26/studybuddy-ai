"use client";

import { useEffect, useMemo } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart";
import { LineChart, Line, XAxis, YAxis, CartesianGrid } from "recharts";
import type { ChartConfig } from "@/components/ui/chart";
import { useUser, useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import type { DailyCheckIn } from "@/lib/types";
import { format } from "date-fns";
import { Skeleton } from "../ui/skeleton";
import { collection, query, orderBy, limit } from "firebase/firestore";

const chartConfig = {
  stressLevel: {
    label: "Stress Level",
    color: "hsl(var(--chart-2))",
  },
} satisfies ChartConfig;

export function ProgressChart() {
  const { user } = useUser();
  const firestore = useFirestore();

  const checkinsQuery = useMemoFirebase(() => {
    if (!user || !firestore) return null;
    return query(
      collection(firestore, "users", user.uid, "dailyCheckIns"),
      orderBy("date", "desc"),
      limit(10)
    );
  }, [user, firestore]);
  
  const { data: checkins, isLoading } = useCollection<DailyCheckIn>(checkinsQuery);

  const chartData = useMemo(() => {
    if (!checkins) return [];
    return checkins
      .map((c) => ({
        // @ts-ignore
        date: c.date ? format(c.date.toDate(), "MMM d") : '',
        stressLevel: c.stressLevel,
      }))
      .reverse();
  }, [checkins]);

  if (isLoading) {
    return <Skeleton className="h-[350px] w-full" />;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Your Progress</CardTitle>
        <CardDescription>
          A look at your stress levels over the last few check-ins.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {chartData.length > 0 ? (
          <ChartContainer config={chartConfig} className="h-[250px] w-full">
            <LineChart
              data={chartData}
              margin={{ top: 5, right: 20, left: -10, bottom: 0 }}
            >
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="date"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
              />
              <YAxis
                domain={[1, 10]}
                tickLine={false}
                axisLine={false}
                tickMargin={8}
              />
              <ChartTooltip content={<ChartTooltipContent />} />
              <ChartLegend content={<ChartLegendContent />} />
              <Line
                dataKey="stressLevel"
                type="monotone"
                stroke="var(--color-stressLevel)"
                strokeWidth={2}
                dot={{
                  fill: "var(--color-stressLevel)",
                }}
                activeDot={{
                  r: 6,
                }}
              />
            </LineChart>
          </ChartContainer>
        ) : (
          <div className="flex h-[250px] items-center justify-center text-muted-foreground">
            <p>No check-in data yet. Submit a check-in to see your progress!</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

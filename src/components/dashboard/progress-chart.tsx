"use client";

import { useEffect, useState, useMemo } from "react";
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
import { useAuth } from "@/hooks/use-auth";
import { getCheckins } from "@/lib/firebase/firestore";
import type { Checkin } from "@/lib/types";
import { format } from "date-fns";
import { Skeleton } from "../ui/skeleton";

const chartConfig = {
  stressLevel: {
    label: "Stress Level",
    color: "hsl(var(--chart-2))",
  },
} satisfies ChartConfig;

export function ProgressChart() {
  const [checkins, setCheckins] = useState<Checkin[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    const fetchCheckins = async () => {
      if (!user) return;
      setLoading(true);
      try {
        const data = await getCheckins(user.uid);
        setCheckins(data);
      } catch (error) {
        console.error("Failed to fetch check-ins:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchCheckins();
  }, [user]);

  const chartData = useMemo(() => {
    return checkins
      .map((c) => ({
        date: format(c.date.toDate(), "MMM d"),
        stressLevel: c.stressLevel,
      }))
      .reverse();
  }, [checkins]);

  if (loading) {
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

"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Textarea } from "@/components/ui/textarea";
import { useUser, useFirestore } from "@/firebase";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

export function DailyCheckin() {
  const [stressLevel, setStressLevel] = useState([5]);
  const [progress, setProgress] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { user } = useUser();
  const firestore = useFirestore();
  const { toast } = useToast();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      toast({
        variant: "destructive",
        title: "Not signed in",
        description: "You must be signed in to submit a check-in.",
      });
      return;
    }
    setIsLoading(true);
    try {
      const checkinRef = collection(firestore, "users", user.uid, "dailyCheckIns");
      await addDoc(checkinRef, {
        stressLevel: stressLevel[0],
        academicProgress: progress,
        date: serverTimestamp(),
        userId: user.uid,
      });
      
      toast({
        title: "Check-in saved!",
        description: "Your daily progress has been recorded.",
      });
      setProgress("");
      setStressLevel([5]);
      router.refresh(); // Refresh server components on the page
    } catch (error) {
      console.error("Error adding check-in:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Could not save your check-in. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <CardTitle>Daily Check-in</CardTitle>
        <CardDescription>
          Record your stress and academic progress for the day.
        </CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit} className="flex-grow flex flex-col">
        <CardContent className="space-y-6 flex-grow">
          <div className="space-y-2">
            <Label htmlFor="stress-level">
              Stress Level: {stressLevel[0]} / 10
            </Label>
            <div className="flex items-center gap-4">
              <span>😌</span>
              <Slider
                id="stress-level"
                min={1}
                max={10}
                step={1}
                value={stressLevel}
                onValueChange={setStressLevel}
                disabled={isLoading}
              />
              <span>😫</span>
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="progress">Today's Progress & Challenges</Label>
            <Textarea
              id="progress"
              placeholder="e.g., Finished chapter 3 of calculus, but struggled with integration by parts..."
              value={progress}
              onChange={(e) => setProgress(e.target.value)}
              disabled={isLoading}
              rows={5}
            />
          </div>
        </CardContent>
        <CardFooter>
          <Button type="submit" className="w-full" disabled={isLoading || !progress}>
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Save Check-in
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}

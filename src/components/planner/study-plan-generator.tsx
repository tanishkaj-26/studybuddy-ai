"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { format } from "date-fns";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { CalendarIcon, Loader2, Save, RefreshCw, Pencil } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useUser, useFirestore } from "@/firebase";
import { generateStudyPlan } from "@/ai/flows/generate-personalized-study-plan";
import { customizeStudyPlan } from "@/ai/flows/customize-study-plan";
import { Timestamp, collection, addDoc, serverTimestamp } from "firebase/firestore";
import { Skeleton } from "@/components/ui/skeleton";
import { MarkdownContent } from "./markdown-content";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

const formSchema = z.object({
  courseName: z.string().min(2, "Course name is too short"),
  examDate: z.date({ required_error: "Exam date is required" }),
  learningPreferences: z.string().min(1, "Please select a preference"),
  topics: z.string().min(10, "Please list some topics to cover"),
});

type FormData = z.infer<typeof formSchema>;

export function StudyPlanGenerator() {
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [generatedPlan, setGeneratedPlan] = useState<string | null>(null);
  const [customizationPrompt, setCustomizationPrompt] = useState("");
  const { toast } = useToast();
  const { user } = useUser();
  const firestore = useFirestore();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      courseName: "",
      learningPreferences: "",
      topics: "",
    },
  });

  const onSubmit = async (data: FormData) => {
    setIsLoading(true);
    setGeneratedPlan(null);
    try {
      const response = await generateStudyPlan({
        ...data,
        examDate: format(data.examDate, "yyyy-MM-dd"),
      });
      setGeneratedPlan(response.studyPlan);
    } catch (error) {
      console.error("Error generating study plan:", error);
      toast({
        variant: "destructive",
        title: "Generation Failed",
        description: "Could not generate a study plan. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegenerate = async () => {
    await onSubmit(form.getValues());
  }

  const handleCustomize = async () => {
    if (!generatedPlan || !customizationPrompt) return;
    setIsLoading(true);
    try {
      const response = await customizeStudyPlan({
        studyPlan: generatedPlan,
        customizationRequest: customizationPrompt,
      });
      setGeneratedPlan(response.customizedStudyPlan);
      setCustomizationPrompt("");
    } catch (error) {
      console.error("Error customizing study plan:", error);
      toast({
        variant: "destructive",
        title: "Customization Failed",
        description: "Could not customize the study plan. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  }

  const handleSavePlan = async () => {
    if (!generatedPlan || !user || !firestore) return;
    const values = form.getValues();
    setIsSaving(true);
    try {
      const studyPlanRef = collection(firestore, "users", user.uid, "studyPlans");
      await addDoc(studyPlanRef, {
        name: values.courseName,
        description: generatedPlan,
        startDate: Timestamp.now(),
        endDate: Timestamp.fromDate(values.examDate),
        userId: user.uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      toast({
        title: "Plan Saved!",
        description: "Your new study plan has been saved to your profile.",
      });
    } catch (error) {
      console.error("Error saving plan:", error);
      toast({
        variant: "destructive",
        title: "Save Failed",
        description: "Could not save your study plan. Please try again.",
      });
    } finally {
      setIsSaving(false);
    }
  };


  return (
    <>
      <Card>
        <CardContent className="pt-6">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <div className="grid md:grid-cols-2 gap-8">
                <FormField
                  control={form.control}
                  name="courseName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Course Name</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Advanced Calculus" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="examDate"
                  render={({ field }) => (
                    <FormItem className="flex flex-col">
                      <FormLabel>Exam Date</FormLabel>
                      <Popover>
                        <PopoverTrigger asChild>
                          <FormControl>
                            <Button
                              variant={"outline"}
                              className={cn(
                                "pl-3 text-left font-normal",
                                !field.value && "text-muted-foreground"
                              )}
                            >
                              {field.value ? (
                                format(field.value, "PPP")
                              ) : (
                                <span>Pick a date</span>
                              )}
                              <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                            </Button>
                          </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            selected={field.value}
                            onSelect={field.onChange}
                            disabled={(date) => date < new Date()}
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="learningPreferences"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Learning Style</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select your preferred learning style" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="visual">Visual (diagrams, charts)</SelectItem>
                        <SelectItem value="auditory">Auditory (lectures, discussions)</SelectItem>
                        <SelectItem value="kinesthetic">Kinesthetic (hands-on, practice)</SelectItem>
                        <SelectItem value="reading-writing">Reading/Writing (notes, textbooks)</SelectItem>
                        <SelectItem value="mixed">Mixed / Balanced</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="topics"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Topics to Cover</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="List the main topics, chapters, or concepts, separated by commas..."
                        rows={4}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} size="lg">
                {isLoading && (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                )}
                Generate Study Plan
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {isLoading && (
         <Card className="mt-8">
            <CardHeader>
                <CardTitle>Generating Your Plan...</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-4 w-5/6" />
            </CardContent>
         </Card>
      )}

      {generatedPlan && !isLoading && (
        <Card className="mt-8 animate-in fade-in-50">
          <CardHeader>
            <CardTitle>Your Personalized Study Plan</CardTitle>
          </CardHeader>
          <CardContent>
             <MarkdownContent content={generatedPlan} />
          </CardContent>
          <CardFooter className="flex-wrap gap-2">
            <Button onClick={handleSavePlan} disabled={isSaving}>
              {isSaving ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Save className="mr-2 h-4 w-4" />
              )}
              Save Plan
            </Button>
            <Button variant="outline" onClick={handleRegenerate} disabled={isLoading}>
                <RefreshCw className="mr-2 h-4 w-4" />
                Regenerate
            </Button>

            <AlertDialog>
                <AlertDialogTrigger asChild>
                    <Button variant="outline" disabled={isLoading}>
                        <Pencil className="mr-2 h-4 w-4" />
                        Customize
                    </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                    <AlertDialogHeader>
                    <AlertDialogTitle>Customize Your Plan</AlertDialogTitle>
                    <AlertDialogDescription>
                        Tell the AI what you'd like to change. For example, "make it shorter", "add more practice problems", or "focus more on integration by parts".
                    </AlertDialogDescription>
                    </AlertDialogHeader>
                    <Textarea
                        placeholder="Your customization request..."
                        value={customizationPrompt}
                        onChange={(e) => setCustomizationPrompt(e.target.value)}
                        rows={3}
                    />
                    <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={handleCustomize} disabled={!customizationPrompt || isLoading}>
                        {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        Submit
                    </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
          </CardFooter>
        </Card>
      )}
    </>
  );
}
